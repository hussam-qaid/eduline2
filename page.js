          // Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector(' .nav-links');
        
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        }); 

        // toggle close
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
        
        // Form Submission 
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم استلام رسالتك بنجاح. فريق الدعم سيقوم بالتواصل معك قريبًا لمساعدتك.');
            contactForm.reset();
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // slight animation when open
           window.addEventListener("load", () => {
            document.body.classList.add("loaded");
        });

        //  whats app flouting icon
         window.addEventListener("scroll", function () {
         const btn = document.getElementById("whatsapp-Btn");
         if (window.scrollY > 200) {
          btn.classList.add("show");
             } else {
           btn.classList.remove("show");
          }
        });

