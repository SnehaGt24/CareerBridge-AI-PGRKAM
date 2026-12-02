package com.prj301.pgrkam;

import com.sun.net.httpserver.HttpExchange;
import java.security.SecureRandom;
import java.security.MessageDigest;
import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.HexFormat;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;

/** Simple email-based sign-in for the local/demo CareerBridge app. */
public final class EmailAuthService {
    public record User(String email, String name) {}
    private record Session(User user, long expiresAt) {}

    private static final Pattern EMAIL = Pattern.compile("^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$");
    private final SecureRandom random = new SecureRandom();
    private final Map<String, Session> sessions = new ConcurrentHashMap<>();
    private final Map<String, String> credentials = new ConcurrentHashMap<>();
    private final Path credentialFile = Path.of(System.getProperty("user.home"), ".careerbridge", "users.db");
    public EmailAuthService() { loadCredentials(); }
    private void loadCredentials() {
        try {
            if (Files.exists(credentialFile)) for (String line : Files.readAllLines(credentialFile)) {
                String[] p=line.split("\\t",2); if(p.length==2) credentials.put(p[0],p[1]);
            }
        } catch (Exception e) { System.err.println("Could not load CareerBridge credentials: "+e.getMessage()); }
    }
    private synchronized void persistCredentials() {
        try { Files.createDirectories(credentialFile.getParent());
            var lines=credentials.entrySet().stream().map(e->e.getKey()+"\t"+e.getValue()).toList();
            Files.write(credentialFile,lines,StandardOpenOption.CREATE,StandardOpenOption.TRUNCATE_EXISTING);
        } catch(Exception e) { throw new IllegalStateException("Could not save account credentials.",e); }
    }
    private String hash(String password, byte[] salt) {
        try { PBEKeySpec spec=new PBEKeySpec(password.toCharArray(),salt,120000,256);
            byte[] key=SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).getEncoded();
            return HexFormat.of().formatHex(key);
        } catch(Exception e) { throw new IllegalStateException(e); }
    }
    public synchronized boolean register(String email, String password) {
        String clean=email.trim().toLowerCase();
        if(!isValidEmail(clean)||password==null||password.length()<8||credentials.containsKey(clean)) return false;
        byte[] salt=new byte[16]; random.nextBytes(salt);
        credentials.put(clean,Base64.getEncoder().encodeToString(salt)+":"+hash(password,salt));
        persistCredentials(); return true;
    }
    public boolean authenticate(String email, String password) {
        if(email==null||password==null) return false;
        String stored=credentials.get(email.trim().toLowerCase()); if(stored==null) return false;
        try { String[] p=stored.split(":",2); byte[] salt=Base64.getDecoder().decode(p[0]);
            return MessageDigest.isEqual(hash(password,salt).getBytes(java.nio.charset.StandardCharsets.UTF_8),p[1].getBytes(java.nio.charset.StandardCharsets.UTF_8));
        } catch(Exception e) { return false; }
    }

    public boolean isValidEmail(String email) {
        return email != null && email.length() <= 254 && EMAIL.matcher(email.trim()).matches();
    }

    public String createSession(String email) {
        String clean = email.trim().toLowerCase();
        String name = clean.substring(0, clean.indexOf('@')).replace('.', ' ');
        name = name.isBlank() ? "Candidate" : Character.toUpperCase(name.charAt(0)) + name.substring(1);
        String id = token();
        sessions.put(id, new Session(new User(clean, name), Instant.now().toEpochMilli() + 8 * 60 * 60_000L));
        return id;
    }

    public User current(HttpExchange ex) {
        String id = cookieValue(ex.getRequestHeaders().getFirst("Cookie"), "CB_SESSION");
        if (id == null) return null;
        Session s = sessions.get(id);
        if (s == null || s.expiresAt() < Instant.now().toEpochMilli()) {
            sessions.remove(id);
            return null;
        }
        return s.user();
    }

    public void logout(HttpExchange ex) {
        String id = cookieValue(ex.getRequestHeaders().getFirst("Cookie"), "CB_SESSION");
        if (id != null) sessions.remove(id);
        ex.getResponseHeaders().add("Set-Cookie", cookie("CB_SESSION", "", 0));
    }

    public void setSessionCookie(HttpExchange ex, String id) {
        ex.getResponseHeaders().add("Set-Cookie", cookie("CB_SESSION", id, 8 * 60 * 60));
    }

    private String cookie(String name, String value, int maxAge) {
        return name + "=" + value + "; Max-Age=" + maxAge + "; Path=/; HttpOnly; SameSite=Lax";
    }

    private String token() {
        byte[] b = new byte[32];
        random.nextBytes(b);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(b);
    }

    private static String cookieValue(String cookie, String name) {
        if (cookie == null) return null;
        for (String p : cookie.split(";")) {
            String[] x = p.trim().split("=", 2);
            if (x.length == 2 && x[0].equals(name)) return x[1];
        }
        return null;
    }
}
