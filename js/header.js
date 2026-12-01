$(function () {
  var $headerContainer = $('site-header');
  if ($headerContainer.length) {
    $headerContainer.load('component/header.html');
  }

  var $footerContainer = $('site-footer');
  if ($footerContainer.length) {
    $footerContainer.load('component/footer.html');
  }

  $(document).on('click', '.header-toggle', function (e) {
    e.preventDefault();
    $('.header-nav').toggleClass('is-active');
  });

  $(document).on('click', '.header-nav__close', function (e) {
    e.preventDefault();
    $('.header-nav').removeClass('is-active');
  });

  $(document).on('click', '.header-nav__item--has-sub > .header-nav__link .header-nav__chevron', function (e) {
    if ($(window).width() >= 1200) return;
    e.preventDefault();
    e.stopPropagation();
    var $item = $(this).closest('.header-nav__item');
    $item.siblings('.header-nav__item').removeClass('is-open');
    $item.toggleClass('is-open');
  });

  $(document).on('click', '.header-action-btn--search', function (e) {
    e.preventDefault();
    var $bar = $('.header-search-bar');
    $bar.toggleClass('is-open');
    if ($bar.hasClass('is-open')) {
      $bar.find('.header-search-form__input').focus();
    }
  });

  $(document).on('click', '.header-search-form__close', function (e) {
    e.preventDefault();
    $('.header-search-bar').removeClass('is-open');
  });

  $(document).on('click', function (e) {
    if ($(e.target).closest('.site-header').length) return;
    $('.header-nav').removeClass('is-active');
    $('.header-nav__item').removeClass('is-open');
    $('.header-search-bar').removeClass('is-open');
  });
});
