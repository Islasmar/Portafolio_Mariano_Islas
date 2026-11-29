(function () {
      document.getElementById('year').textContent = String(new Date().getFullYear());

      var nav = document.getElementById('nav');
      var toggle = document.getElementById('navToggle');
      var mobile = document.getElementById('navMobile');

      function onScroll() {
        nav.classList.toggle('is-scrolled', window.scrollY > 24);
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        mobile.hidden = open;
        mobile.classList.toggle('is-open', !open);
      });

      mobile.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          toggle.setAttribute('aria-expanded', 'false');
          mobile.hidden = true;
          mobile.classList.remove('is-open');
        });
      });

      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        document.querySelectorAll('.reveal').forEach(function (el) {
          io.observe(el);
        });
      } else {
        document.querySelectorAll('.reveal').forEach(function (el) {
          el.classList.add('is-visible');
        });
      }
    })();
