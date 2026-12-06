<?php
  $host = getenv('DB_HOST');
  $port = getenv('DB_PORT');
  $database = getenv('DB_NAME');
  $username = getenv('DB_USER');
  $password = getenv('DB_PASS');
  $message = "";

  if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name = trim($_POST["name"] ?? '');
    $email = trim($_POST["email"] ?? '');
    $phone = trim($_POST["phone"] ?? '');
    $institution = trim($_POST["institution"] ?? '');
    $reason = trim($_POST["reason"] ?? '');

    if (!empty($name) && !empty($email) && !empty($phone) && !empty($institution) && !empty($reason)) {
      if (!ctype_digit($phone)) {
        $message = "Nomor WhatsApp hanya boleh berisi angka!";
      } else {
        try {
          $pdo = new PDO("pgsql:host=$host;port=$port;dbname=$database;sslmode=require", $username, $password);

          $sql = "INSERT INTO registration (name, email, phone, institution, reason) VALUES (?, ?, ?, ?, ?)";
          $stmt = $pdo->prepare($sql);
          $stmt->execute([$name, $email, $phone, $institution, $reason]);

          $message = "Pendaftaran berhasil disimpan!";
        } catch (PDOException $e) {
          $message = "Gagal: " . $e->getMessage();
        }
      }
    }
  }
?>

<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Formulir pendaftaran seminar BEHIND THE VOICE">
    <title>Registration | BEHIND THE VOICE</title>
    <link rel="stylesheet" href="../assets/css/style.css">
  </head>
  <body>
    <header class="site-header">
      <div class="container navbar">
<<<<<<< HEAD
        <a class="logo" href="../index.html">BEHIND <span>THE VOICE</span></a>
=======
        <a class="logo" href="index.html">BEHIND <span>THE VOICE</span></a>
>>>>>>> origin/master
        <button class="menu-toggle" type="button" aria-label="Buka menu" aria-expanded="false">☰</button>
        <nav aria-label="Navigasi utama">
          <ul class="nav-links">
            <li><a href="../index.html">Home</a></li>
            <li><a href="../about.html">About</a></li>
            <li><a href="../comparison-learning.html">Comparison &amp; Learning</a></li>
            <li><a href="../speakers-schedule.html">Speakers &amp; Schedule</a></li>
            <li><a href="../contact.html">Contact</a></li>
            <li><a class="btn btn-primary" href="registration.php">Register Now</a></li>
          </ul>
        </nav>
      </div>
    </header>
    <main>
      <section class="section">
        <div class="container reveal">
          <div class="hero-label">JOIN THE SEMINAR</div>
          <h1 class="section-title">Formulir Registrasi</h1>
          <p class="section-description">Silakan isi data berikut untuk mendaftar seminar BEHIND THE VOICE.</p>
          <form class="form-section" id="registrationForm" method="POST">
            <div class="form-group"><label for="name">Nama lengkap</label><input id="name" name="name" type="text" placeholder="Masukkan nama lengkap" required></div>
            <div class="form-group"><label for="email">Email</label><input id="email" name="email" type="email" placeholder="nama@email.com" required></div>
            <div class="form-group"><label for="phone">Nomor WhatsApp</label><input id="phone" name="phone" type="tel" placeholder="Masukkan nomor WhatsApp" required></div>
            <div class="form-group"><label for="institution">Asal sekolah / kampus / instansi</label><input id="institution" name="institution" type="text" placeholder="Masukkan asal instansi"></div>
            <div class="form-group"><label for="reason">Alasan mengikuti seminar</label><textarea id="reason" name="reason" placeholder="Tuliskan alasan Anda"></textarea></div>
            <button class="btn btn-primary" type="submit">Kirim Pendaftaran</button>
            <p id="formMessage" class="section-description" aria-live="polite"><?= htmlspecialchars($message) ?></p>
          </form>
        </div>
      </section>
    </main>
    <footer class="site-footer">
      <div class="container">
        <div class="footer-content">
<<<<<<< HEAD
          <div><a class="logo" href="../index.html">BEHIND <span>THE VOICE</span></a><p class="section-description">Understanding the Difference Between Vocaloid and AI-Generated Music.</p></div>
=======
          <div><a class="logo" href="index.html">BEHIND <span>THE VOICE</span></a><p class="section-description">Understanding the Difference Between Vocaloid and AI-Generated Music.</p></div>
>>>>>>> origin/master
          <p class="section-description">Seminar Musik Digital &amp; Teknologi</p>
        </div>
        <div class="footer-bottom">© 2026 BEHIND THE VOICE. All rights reserved.</div>
      </div>
    </footer>
    <script src="../assets/js/script.js"></script>
  </body>
</html>
