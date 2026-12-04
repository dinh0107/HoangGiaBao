$(function () {
  var $slider = $('.hero-slider');
  if (!$slider.length) return;

  $slider.owlCarousel({
    items: 1,
    loop: true,
    autoplay: true,
    autoplayTimeout: 5000,
    autoplayHoverPause: true,
    smartSpeed: 600,
    nav: false,
    dots: false
  });

  $('.hero-slider__nav--prev').on('click', function (e) {
    e.preventDefault();
    $slider.trigger('prev.owl.carousel');
  });

  $('.hero-slider__nav--next').on('click', function (e) {
    e.preventDefault();
    $slider.trigger('next.owl.carousel');
  });

  $('.hero-dots__item').on('click', function (e) {
    e.preventDefault();
    var index = $(this).data('slide');
    $slider.trigger('to.owl.carousel', [index, 400]);
  });

  $slider.on('changed.owl.carousel', function (e) {
    var index = e.relatedTarget.relative(e.item.index);
    $('.hero-dots__item')
      .removeClass('is-active')
      .eq(index)
      .addClass('is-active');
  });

  $('.hero-scroll').on('click', function (e) {
    var target = $(this).attr('href');
    if (target && $(target).length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $(target).offset().top }, 500);
    }
  });
});

$(function () {
  var $productSlider = $('.product-slider');
  if (!$productSlider.length) return;

  var formatNum = function (n) {
    return n < 10 ? '0' + n : '' + n;
  };

  var syncCounter = function (e) {
    var totalSteps = e.relatedTarget.maximum() + 1;
    var currentStep = e.item.index + 1;
    $('.product-section .product-counter__current').text(formatNum(currentStep));
    $('.product-section .product-counter__total').text('/' + formatNum(totalSteps));
  };

  $productSlider.on('initialized.owl.carousel resized.owl.carousel changed.owl.carousel', syncCounter);

  $productSlider.owlCarousel({
    loop: false,
    rewind: true,
    margin: 16,
    autoplay: true,
    autoplayTimeout: 5000,
    autoplayHoverPause: true,
    nav: false,
    dots: false,
    smartSpeed: 450,
    responsive: {
      0: { items: 1 },
      576: { items: 2 },
      992: { items: 4 }
    }
  });

  $('.product-section .product-nav__btn--prev').on('click', function (e) {
    e.preventDefault();
    $productSlider.trigger('prev.owl.carousel');
  });

  $('.product-section .product-nav__btn--next').on('click', function (e) {
    e.preventDefault();
    $productSlider.trigger('next.owl.carousel');
  });
});

$(function () {
  var formatNum = function (n) {
    return n < 10 ? '0' + n : '' + n;
  };

  $('.catalog-block .tab-pane').each(function () {
    var $pane = $(this);
    var $slider = $pane.find('.catalog-slider');
    if (!$slider.length) return;

    var syncCounter = function (e) {
      var totalSteps = e.relatedTarget.maximum() + 1;
      var currentStep = e.item.index + 1;
      $pane.find('.product-counter__current').text(formatNum(currentStep));
      $pane.find('.product-counter__total').text('/' + formatNum(totalSteps));
    };

    $slider.on('initialized.owl.carousel resized.owl.carousel changed.owl.carousel', syncCounter);

    $slider.owlCarousel({
      loop: false,
      rewind: true,
      margin: 14,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      nav: false,
      dots: false,
      smartSpeed: 450,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 }
      }
    });

    $pane.find('.product-nav__btn--prev').on('click', function (e) {
      e.preventDefault();
      $slider.trigger('prev.owl.carousel');
    });

    $pane.find('.product-nav__btn--next').on('click', function (e) {
      e.preventDefault();
      $slider.trigger('next.owl.carousel');
    });
  });

  $(document).on('shown.bs.tab', '.catalog-tab[data-toggle="tab"]', function (e) {
    var target = $(e.target).attr('href');
    $(target).find('.catalog-slider').trigger('refresh.owl.carousel');
  });
});

$(function () {
  var formatNum = function (n) {
    return n < 10 ? '0' + n : '' + n;
  };

  $('.color-meaning-section .tab-pane').each(function () {
    var $pane = $(this);
    var $colorSlider = $pane.find('.color-slider');
    if (!$colorSlider.length) return;

    var syncCounter = function (e) {
      var totalSteps = e.relatedTarget.maximum() + 1;
      var currentStep = e.item.index + 1;
      $pane.find('.product-counter__current').text(formatNum(currentStep));
      $pane.find('.product-counter__total').text('/' + formatNum(totalSteps));
    };

    $colorSlider.on('initialized.owl.carousel resized.owl.carousel changed.owl.carousel', syncCounter);

    $colorSlider.owlCarousel({
      loop: false,
      rewind: true,
      margin: 16,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      nav: false,
      dots: false,
      smartSpeed: 450,
      responsive: {
        0: { items: 1 },
        576: { items: 2 }
      }
    });

    $pane.find('.product-nav__btn--prev').on('click', function (e) {
      e.preventDefault();
      $colorSlider.trigger('prev.owl.carousel');
    });

    $pane.find('.product-nav__btn--next').on('click', function (e) {
      e.preventDefault();
      $colorSlider.trigger('next.owl.carousel');
    });
  });

  $(document).on('shown.bs.tab', '.color-swatch[data-toggle="tab"]', function (e) {
    var target = $(e.target).attr('href');
    $(target).find('.color-slider').trigger('refresh.owl.carousel');
  });
});

$(function () {
  var $deck = $('.testimonial-deck');
  if (!$deck.length) return;

  var $section = $('.testimonial-section');
  var total = $deck.children('.testimonial-card').length;
  var current = 0;
  var busy = false;
  var formatNum = function (n) {
    return n < 10 ? '0' + n : '' + n;
  };

  $section.find('.product-counter__total').text('/' + formatNum(total));
  $section.find('.product-counter__current').text(formatNum(1));
  if (total <= 1) return;

  var shuffleStep = function (dir) {
    if (busy) return;
    busy = true;
    current = (current + dir + total) % total;
    $section.find('.product-counter__current').text(formatNum(current + 1));

    if (dir > 0) {
      var $front = $deck.children('.testimonial-card').first();
      $front.addClass('is-leaving').appendTo($deck);
      $front[0].offsetHeight;
      requestAnimationFrame(function () {
        $front.addClass('is-shuffling');
      });
      setTimeout(function () {
        $front.addClass('is-resetting').removeClass('is-leaving is-shuffling');
        $front[0].offsetHeight;
        requestAnimationFrame(function () {
          $front.removeClass('is-resetting');
          busy = false;
        });
      }, 360);
    } else {
      var $last = $deck.children('.testimonial-card').last();
      $last.addClass('is-resetting is-shuffling').prependTo($deck);
      $last[0].offsetHeight;
      requestAnimationFrame(function () {
        $last.removeClass('is-resetting is-shuffling');
        setTimeout(function () { busy = false; }, 360);
      });
    }
  };

  var timer;
  var startTimer = function () {
    clearInterval(timer);
    timer = setInterval(function () { shuffleStep(1); }, 5000);
  };

  $section.find('.product-nav__btn--next').on('click', function (e) {
    e.preventDefault();
    shuffleStep(1);
    startTimer();
  });

  $section.find('.product-nav__btn--prev').on('click', function (e) {
    e.preventDefault();
    shuffleStep(-1);
    startTimer();
  });

  startTimer();
  $deck.on('mouseenter', function () {
    if ($(window).width() >= 992) clearInterval(timer);
  });
  $deck.on('mouseleave', function () {
    if ($(window).width() >= 992) startTimer();
  });
});

$(function () {
  var $stats = $('.about-stats');
  if (!$stats.length) return;

  var started = false;
  var runCounters = function () {
    if (started) return;
    started = true;
    $stats.find('.about-stat__number').each(function () {
      var $el = $(this);
      var target = parseInt($el.data('target'), 10) || 0;
      var suffix = $el.data('suffix') || '';
      var duration = 1400;
      var start = performance.now();

      var step = function (now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        $el.text(Math.round(target * eased) + suffix);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  };

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        runCounters();
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe($stats[0]);
  } else {
    runCounters();
  }
});

$(function () {
  $(document).on('shown.bs.tab', '.vision-tab[data-toggle="tab"]', function (e) {
    var index = $(e.target).index() + 1;
    var total = $(e.target).closest('.vision-tabs').children('.vision-tab').length;
    var formatNum = function (n) { return n < 10 ? '0' + n : '' + n; };
    $(e.target).closest('.vision-card').find('.vision-counter').text(formatNum(index) + '/' + formatNum(total));
  });
});

$(function () {
  var formatVnd = function (val) {
    return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
  };

  var $sidebar = $('.filter-sidebar');
  if ($sidebar.length) {
    $sidebar.on('click', '.filter-chip', function (e) {
      e.preventDefault();
      var $chip = $(this);
      $chip.siblings('.filter-chip').removeClass('is-active');
      $chip.addClass('is-active');
      if ($chip.data('price')) {
        var p = parseInt($chip.data('price'), 10);
        $sidebar.find('.filter-range').val(p);
        $sidebar.find('.filter-price__value').text('0đ - ' + formatVnd(p));
      }
    });

    $sidebar.on('input', '.filter-range', function () {
      var val = parseInt($(this).val(), 10) || 0;
      $sidebar.find('.filter-price__value').text('0đ - ' + formatVnd(val));
    });

    $sidebar.on('click', '.color-swatch', function (e) {
      e.preventDefault();
      $(this).siblings('.color-swatch').removeClass('is-active');
      $(this).addClass('is-active');
    });

    $sidebar.on('click', '.filter-reset', function (e) {
      e.preventDefault();
      $sidebar.find('.filter-chip').removeClass('is-active');
      $sidebar.find('.filter-range').val(0);
      $sidebar.find('.filter-price__value').text('0đ - 0đ');
      $sidebar.find('.filter-check input').prop('checked', false);
      $sidebar.find('.color-swatch').removeClass('is-active');
    });
  }

  var $cart = $('.cart-page-section');
  if ($cart.length) {
    var recalcCart = function () {
      var subtotal = 0;
      var $items = $cart.find('.cart-item');
      $items.each(function () {
        var $item = $(this);
        var price = parseInt($item.data('price'), 10) || 0;
        var qty = parseInt($item.find('.cart-qty__input').val(), 10) || 0;
        var rowTotal = price * qty;
        $item.find('.cart-item__total').text(formatVnd(rowTotal));
        if ($item.find('.cart-item__check').is(':checked')) {
          subtotal += rowTotal;
        }
      });
      var shipping = subtotal > 0 ? (parseInt($cart.data('shipping'), 10) || 0) : 0;
      $cart.find('.cart-page__count').text($items.length);
      $cart.find('.cart-summary__subtotal').text(formatVnd(subtotal));
      $cart.find('.cart-summary__shipping').text(formatVnd(shipping));
      $cart.find('.cart-summary__total').text(formatVnd(subtotal + shipping));
      var checkedCount = $items.find('.cart-item__check:checked').length;
      $cart.find('#cart-select-all').prop('checked', $items.length > 0 && checkedCount === $items.length);
    };

    var setQtyVal = function ($input, val) {
      val = Math.max(1, parseInt(val, 10) || 1);
      $input.val(val < 10 && $input.data('pad') ? '0' + val : val);
    };

    $cart.on('click', '.cart-qty__btn', function (e) {
      e.preventDefault();
      var $btn = $(this);
      var $input = $btn.closest('.cart-qty').find('.cart-qty__input');
      var val = parseInt($input.val(), 10) || 1;
      setQtyVal($input, $btn.hasClass('cart-qty__btn--plus') ? val + 1 : val - 1);
      recalcCart();
    });

    $cart.on('input', '.cart-qty__input', function () {
      var digits = $(this).val().replace(/\D/g, '');
      if ($(this).val() !== digits) {
        $(this).val(digits);
      }
      recalcCart();
    });

    $cart.on('change', '.cart-qty__input', function () {
      setQtyVal($(this), $(this).val());
      recalcCart();
    });

    $cart.on('change', '.cart-item__check', recalcCart);

    $cart.on('change', '#cart-select-all', function () {
      $cart.find('.cart-item__check').prop('checked', $(this).is(':checked'));
      recalcCart();
    });

    $cart.on('click', '.cart-item__remove', function (e) {
      e.preventDefault();
      $(this).closest('.cart-item').remove();
      recalcCart();
    });

    $cart.on('click', '.cart-clear-all', function (e) {
      e.preventDefault();
      $cart.find('.cart-item').remove();
      recalcCart();
    });
  }

  var $detail = $('.product-detail-section');
  if ($detail.length) {
    var $thumbsCarousel = $detail.find('.product-gallery__thumbs');
    if ($thumbsCarousel.length) {
      $thumbsCarousel.owlCarousel({
        loop: false,
        margin: 10,
        nav: false,
        dots: false,
        responsive: {
          0: { items: 4 },
          576: { items: 5 }
        }
      });
    }

    $detail.on('click', '.product-gallery__thumb', function (e) {
      e.preventDefault();
      var $thumb = $(this);
      var src = $thumb.attr('href');
      $detail.find('.product-gallery__thumb').removeClass('is-active');
      $thumb.addClass('is-active');
      $detail.find('.product-gallery__zoom').attr('href', src);
      $detail.find('.product-gallery__main img').attr('src', src);
    });

    $detail.on('click', '.product-gallery__zoom', function (e) {
      e.preventDefault();
      if (!$.fancybox) return;
      var $thumbs = $detail.find('.product-gallery__thumb');
      var items = $thumbs.map(function () {
        return { src: $(this).attr('href'), opts: { caption: $(this).find('img').attr('alt') || '' } };
      }).get();
      var activeIdx = Math.max(0, $thumbs.index($thumbs.filter('.is-active')));
      $.fancybox.open(items, { loop: true }, activeIdx);
    });

    var syncDetailQty = function (val) {
      val = Math.max(1, parseInt(val, 10) || 1);
      $detail.find('.cart-qty__input').val(val < 10 ? '0' + val : val);
    };

    $detail.on('click', '.cart-qty__btn', function (e) {
      e.preventDefault();
      var $btn = $(this);
      var cur = parseInt($btn.closest('.cart-qty').find('.cart-qty__input').val(), 10) || 1;
      syncDetailQty($btn.hasClass('cart-qty__btn--plus') ? cur + 1 : cur - 1);
    });

    $detail.on('input', '.cart-qty__input', function () {
      var digits = $(this).val().replace(/\D/g, '');
      $detail.find('.cart-qty__input').val(digits);
    });

    $detail.on('change', '.cart-qty__input', function () {
      syncDetailQty($(this).val());
    });
  }

  var $relatedSlider = $('.related-slider');
  if ($relatedSlider.length) {
    $relatedSlider.owlCarousel({
      loop: false,
      rewind: true,
      margin: 20,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      nav: false,
      dots: false,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 4 }
      }
    });

    $('.related-nav__btn--prev').on('click', function (e) {
      e.preventDefault();
      $relatedSlider.trigger('prev.owl.carousel');
    });

    $('.related-nav__btn--next').on('click', function (e) {
      e.preventDefault();
      $relatedSlider.trigger('next.owl.carousel');
    });
  }

  var qrTimer = null;
  $('.checkout-form').on('submit', function (e) {
    e.preventDefault();
    var $checked = $(this).find('input[name="payment_method"]:checked');
    if ($checked.val() === 'qrpay') {
      var total = $(this).find('.cart-summary__total').text();
      if (total) $('#qrPayModal .qr-modal__total').text(total);
      clearInterval(qrTimer);
      var sec = 600;
      var renderTimer = function () {
        var m = Math.floor(sec / 60);
        var s = sec % 60;
        $('#qrPayModal .qr-modal__timer').text((m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s));
      };
      renderTimer();
      qrTimer = setInterval(function () {
        if (sec > 0) sec--;
        renderTimer();
      }, 1000);
      $('#qrPayModal').modal('show');
      return;
    }
    var method = $checked.closest('.payment-option').find('.payment-option__text').text();
    if (method) {
      $('#orderSuccessModal .order-modal__payment').text(method);
    }
    $('#orderSuccessModal').modal('show');
  });

  $('#qrPayModal').on('hidden.bs.modal', function () {
    clearInterval(qrTimer);
  });

  var $featuredNews = $('.featured-news-slider');
  if ($featuredNews.length) {
    var fmt2 = function (n) { return n < 10 ? '0' + n : '' + n; };
    var updateNewsCounter = function (e) {
      var count = e.item.count || 1;
      var idx = (e.item.index % count) + 1;
      $('.featured-news__counter').html(fmt2(idx) + '<span>/' + fmt2(count) + '</span>');
    };
    $featuredNews.on('initialized.owl.carousel changed.owl.carousel', updateNewsCounter).owlCarousel({
      items: 1,
      loop: false,
      rewind: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      nav: false,
      dots: false
    });
    $('.featured-news__prev').on('click', function (e) {
      e.preventDefault();
      $featuredNews.trigger('prev.owl.carousel');
    });
    $('.featured-news__next').on('click', function (e) {
      e.preventDefault();
      $featuredNews.trigger('next.owl.carousel');
    });
  }

  var $newsToc = $('.news-toc');
  var $newsArticle = $('.product-article');
  if ($newsToc.length && $newsArticle.length) {
    var $tocList = $newsToc.find('.news-toc__list').empty();
    var $headings = $newsArticle.find('h2, h3, h4, h5, h6').filter(function () {
      return $.trim($(this).text()) !== '';
    });

    if (!$headings.length) {
      $newsToc.hide();
      $('.news-toc__fab').hide();
    } else {
      $headings.each(function (i) {
        var $h = $(this);
        var id = $h.attr('id');
        if (!id) {
          id = 'sec-' + (i + 1);
          $h.attr('id', id);
        }
        var level = parseInt(this.tagName.slice(1), 10);
        var cls = 'news-toc__link' + (level > 2 ? ' news-toc__link--sub news-toc__link--l' + level : '') + (i === 0 ? ' is-active' : '');
        var $link = $('<a>', { href: '#' + id, 'class': cls }).text($.trim($h.text()));
        $tocList.append($('<li>').append($link));
      });

      $(window).on('scroll.newsToc', function () {
        var scrollPos = $(window).scrollTop() + 120;
        var activeId = $headings.first().attr('id');
        $headings.each(function () {
          if ($(this).offset().top <= scrollPos) {
            activeId = $(this).attr('id');
          }
        });
        $tocList.find('.news-toc__link').removeClass('is-active');
        $tocList.find('.news-toc__link[href="#' + activeId + '"]').addClass('is-active');
      });
    }
  }

  $(document).on('click', '.news-toc__fab', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $('.news-toc, .policy-nav').toggleClass('is-open');
  });

  $(document).on('click', '.news-toc__close', function (e) {
    e.preventDefault();
    $('.news-toc, .policy-nav').removeClass('is-open');
  });

  $(document).on('click', function (e) {
    if (!$(e.target).closest('.news-toc, .policy-nav, .news-toc__fab').length) {
      $('.news-toc, .policy-nav').removeClass('is-open');
    }
  });

  $(document).on('click', '.news-toc__link', function (e) {
    var target = $(this).attr('href');
    if (target && target.charAt(0) === '#' && $(target).length) {
      e.preventDefault();
      $(this).closest('.news-toc__list').find('.news-toc__link').removeClass('is-active');
      $(this).addClass('is-active');
      $('.news-toc').removeClass('is-open');
      $('html, body').animate({ scrollTop: $(target).offset().top - 96 }, 300);
    }
  });

  var $relatedNews = $('.related-news-slider');
  if ($relatedNews.length) {
    $relatedNews.owlCarousel({
      loop: false,
      rewind: true,
      margin: 20,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      nav: false,
      dots: false,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 }
      }
    });
    $('.related-news__prev').on('click', function (e) {
      e.preventDefault();
      $relatedNews.trigger('prev.owl.carousel');
    });
    $('.related-news__next').on('click', function (e) {
      e.preventDefault();
      $relatedNews.trigger('next.owl.carousel');
    });
  }

  var $newsSlider = $('.news-slider');
  if ($newsSlider.length) {
    $newsSlider.owlCarousel({
      loop: false,
      rewind: true,
      margin: 20,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      nav: false,
      dots: false,
      responsive: {
        0: { items: 1 },
        576: { items: 2 },
        992: { items: 3 }
      }
    });
  }

  $(window).on('scroll', function () {
    $('.sticky-cta__top').toggleClass('is-visible', $(this).scrollTop() > 200);
  });

  $(document).on('click', '.sticky-cta__top', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 400);
  });

  $(document).on('click', '.filter-mobile-btn', function (e) {
    e.preventDefault();
    e.stopPropagation();
    $('.filter-sidebar').addClass('is-open');
  });

  $(document).on('click', '.filter-sidebar__close', function (e) {
    e.preventDefault();
    $('.filter-sidebar').removeClass('is-open');
  });

  $(document).on('click', function (e) {
    if (!$(e.target).closest('.filter-sidebar, .filter-mobile-btn').length) {
      $('.filter-sidebar').removeClass('is-open');
    }
  });

  if ($('.policy-nav').length) {
    function activatePolicyTab(target) {
      if (!target || !$(target + '.policy-tab-pane').length) return;
      $('.policy-nav__link').removeClass('is-active');
      $('.policy-nav__link[href="' + target + '"]').addClass('is-active');
      $('.policy-tab-pane').removeClass('is-active');
      $(target).addClass('is-active');
    }

    if (window.location.hash) {
      activatePolicyTab(window.location.hash);
    }

    $(window).on('hashchange', function () {
      activatePolicyTab(window.location.hash);
    });

    $(document).on('click', '.policy-nav__link', function (e) {
      e.preventDefault();
      var target = $(this).attr('href');
      activatePolicyTab(target);
      $('.policy-nav').removeClass('is-open');
      if (history.replaceState) {
        history.replaceState(null, '', target);
      }
    });
  }

  if ($('.search-page__form').length && window.URLSearchParams) {
    var searchKeyword = new URLSearchParams(window.location.search).get('q');
    if (searchKeyword) {
      $('.search-page__input').val(searchKeyword);
      $('.search-page__summary strong').text(searchKeyword);
    }
  }
});
