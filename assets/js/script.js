                (function($) {
	
	"use strict";
	
	//Hide Loading Box (Preloader)
	function handlePreloader() {
		if($('.loader-wrap').length){
			$('.loader-wrap').delay(1000).fadeOut(500);
		}
	}

	if ($(".preloader-close").length) {
        $(".preloader-close").on("click", function(){
            $('.loader-wrap').delay(200).fadeOut(500);
        })
    }
	
	//Update Header Style and Scroll to Top
	function headerStyle() {
		if($('.main-header').length){
			var windowpos = $(window).scrollTop();
			var siteHeader = $('.main-header');
			var scrollLink = $('.scroll-top');
			if (windowpos >= 110) {
				siteHeader.addClass('fixed-header');
				scrollLink.addClass('open');
			} else {
				siteHeader.removeClass('fixed-header');
				scrollLink.removeClass('open');
			}
		}
	}
	
	headerStyle();

	//Mobile Menu Initialization Function - Can be called after header loads
	window.initMobileMenu = function() {
		//Mobile Nav Hide Show
		if($('.mobile-menu').length){
			
			// Only add content if not already added
			if($('.mobile-menu .menu-outer').html() === '') {
				var mobileMenuContent = $('.main-header .menu-area .main-menu').html();
				$('.mobile-menu .menu-box .menu-outer').append(mobileMenuContent);
				
				// Try to initialize custom scrollbar if available
				if($('.mobile-menu .menu-box').mCustomScrollbar) {
					$('.mobile-menu .menu-box').mCustomScrollbar();
				}
			}
			
			//Dropdown Button
			$('.mobile-menu li.dropdown .dropdown-btn').off('click').on('click', function() {
				$(this).toggleClass('open');
				$(this).prev('ul').slideToggle(500);
			});
			//Dropdown Button
			$('.mobile-menu li.dropdown .dropdown-btn').off('click').on('click', function() {
				$(this).prev('.megamenu').slideToggle(900);
			});
			//Menu Toggle Btn
			$('.mobile-nav-toggler').off('click').on('click', function() {
				$('body').addClass('mobile-menu-visible');
			});

			//Menu Toggle Btn
			$('.mobile-menu .menu-backdrop,.mobile-menu .close-btn').off('click').on('click', function() {
				$('body').removeClass('mobile-menu-visible');
			});
		}
	};

	// Call it immediately for initial page load
	window.initMobileMenu();

	//Submenu Dropdown Toggle
	if($('.main-header li.dropdown ul').length){
		$('.main-header .navigation li.dropdown').append('<div class="dropdown-btn"><span class="fas fa-angle-down"></span></div>');
		
	}


	// Scroll to a Specific Div
	if($('.scroll-to-target').length){
		$(".scroll-to-target").on('click', function() {
			var target = $(this).attr('data-target');
		   // animate
		   $('html, body').animate({
			   scrollTop: $(target).offset().top
			 }, 1000);
	
		});
	}

	// Elements Animation
	if($('.wow').length){
		var wow = new WOW({
		mobile:       false
		});
		wow.init();
	}

	//Contact Form Validation
	if($('#contact-form').length){
		$('#contact-form').validate({
			rules: {
				username: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				phone: {
					required: true
				},
				subject: {
					required: true
				},
				message: {
					required: true
				}
			}
		});
	}

	//Fact Counter + Text Count
	if($('.count-box').length){
		$('.count-box').appear(function(){
	
			var $t = $(this),
				n = $t.find(".count-text").attr("data-stop"),
				r = parseInt($t.find(".count-text").attr("data-speed"), 10);
				
			if (!$t.hasClass("counted")) {
				$t.addClass("counted");
				$({
					countNum: $t.find(".count-text").text()
				}).animate({
					countNum: n
				}, {
					duration: r,
					easing: "linear",
					step: function() {
						$t.find(".count-text").text(Math.floor(this.countNum));
					},
					complete: function() {
						$t.find(".count-text").text(this.countNum);
					}
				});
			}
			
		},{accY: 0});
	}


	//LightBox / Fancybox
	if($('.lightbox-image').length) {
		$('.lightbox-image').fancybox({
			openEffect  : 'fade',
			closeEffect : 'fade',
			helpers : {
				media : {}
			}
		});
	}


	//Tabs Box
	if($('.tabs-box').length){
		$('.tabs-box .tab-buttons .tab-btn').on('click', function(e) {
			e.preventDefault();
			var target = $($(this).attr('data-tab'));
			
			if ($(target).is(':visible')){
				return false;
			}else{
				target.parents('.tabs-box').find('.tab-buttons').find('.tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				target.parents('.tabs-box').find('.tabs-content').find('.tab').fadeOut(0);
				target.parents('.tabs-box').find('.tabs-content').find('.tab').removeClass('active-tab');
				$(target).fadeIn(300);
				$(target).addClass('active-tab');
			}
		});
	}


	//Pricing Tabs
	if($('.pricing-tabs').length){
		$('.pricing-tabs .tab-btns .tab-btn').on('click', function(e) {
			e.preventDefault();
			var target = $($(this).attr('data-tab'));
			
			if ($(target).hasClass('actve-tab')){
				return false;
			}else{
				$('.pricing-tabs .tab-btns .tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				$('.pricing-tabs .pr-content .pr-tab').removeClass('active-tab');
				$(target).addClass('active-tab');
			}
		});
	}



	//Accordion Box
	if($('.accordion-box').length){
		$(".accordion-box").on('click', '.acc-btn', function() {
			
			var outerBox = $(this).parents('.accordion-box');
			var target = $(this).parents('.accordion');
			
			if($(this).hasClass('active')!==true){
				$(outerBox).find('.accordion .acc-btn').removeClass('active');
			}
			
			if ($(this).next('.acc-content').is(':visible')){
				return false;
			}else{
				$(this).addClass('active');
				$(outerBox).children('.accordion').removeClass('active-block');
				$(outerBox).find('.accordion').children('.acc-content').slideUp(300);
				target.addClass('active-block');
				$(this).next('.acc-content').slideDown(300);	
			}
		});	
	}


	// banner-carousel
	if ($('.banner-carousel').length) {
        $('.banner-carousel').owlCarousel({
            loop:true,
			margin:0,
			nav:true,
			animateOut: 'fadeOut',
    		animateIn: 'fadeIn',
    		active: true,
			smartSpeed: 1000,
			autoplay: 6000,
            navText: [ '<span class="far fa-long-arrow-left"></span>', '<span class="far fa-long-arrow-right"></span>' ],
            responsive:{
                0:{
                    items:1
                },
                600:{
                    items:1
                },
                800:{
                    items:1
                },
                1024:{
                    items:1
                }
            }
        });
    }


    //two-column-carousel
	if ($('.two-column-carousel').length) {
		$('.two-column-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			smartSpeed: 1000,
			autoplay: 500,
			navText: [ '<span class="fas fa-algle-left"></span>', '<span class="fas fa-algle-left-right"></span>' ],
			responsive:{
				0:{
					items:1
				},
				480:{
					items:1
				},
				600:{
					items:1
				},
				800:{
					items:2
				},
				1024:{
					items:2
				}
			}
		});    		
	}


    //three-item-carousel
	if ($('.three-item-carousel').length) {
		$('.three-item-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			smartSpeed: 1000,
			autoplay: 500,
			navText: [ '<span class="far fa-long-arrow-alt-left"></span>', '<span class="far fa-long-arrow-alt-right"></span>' ],
			responsive:{
				0:{
					items:1
				},
				480:{
					items:1
				},
				600:{
					items:2
				},
				800:{
					items:2
				},
				1024:{
					items:3
				}
			}
		});    		
	}


	// Four Item Carousel
	if ($('.four-item-carousel').length) {
		$('.four-item-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			smartSpeed: 500,
			autoplay: 3000,
			navText: [ '<span class="fas fa-angle-left"></span>', '<span class="fas fa-angle-right"></span>' ],
			responsive:{
				0:{
					items:1
				},
				600:{
					items:2
				},
				800:{
					items:2
				},
				1024:{
					items:3
				},
				1200:{
					items:4
				}
			}
		});    		
	}


	// single-item-carousel
	if ($('.single-item-carousel').length) {
		$('.single-item-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:false,
			smartSpeed: 3000,
			autoplay: 1000,
			navText: [ '<span class="icon-Left-Arrow"></span>', '<span class="icon-Right-Arrow"></span>' ],
			responsive:{
				0:{
					items:1
				},
				480:{
					items:1
				},
				600:{
					items:1
				},
				800:{
					items:1
				},			
				1200:{
					items:1
				}

			}
		});    		
	}


	// clients-carousel
	if ($('.clients-carousel').length) {
		$('.clients-carousel').owlCarousel({
			loop:true,
			margin:30,
			nav:false,
			smartSpeed: 3000,
			autoplay: true,
			navText: [ '<span class="fas fa-angle-left"></span>', '<span class="fas fa-angle-right"></span>' ],
			responsive:{
				0:{
					items:1
				},
				480:{
					items:2
				},
				600:{
					items:3
				},
				800:{
					items:4
				},			
				1200:{
					items:5
				}

			}
		});    		
	}


	//Add One Page nav
	if($('.scroll-nav').length) {
		$('.scroll-nav').onePageNav();
	}

	//Sortable Masonary with Filters
	function enableMasonry() {
		if($('.sortable-masonry').length){
	
			var winDow = $(window);
			// Needed variables
			var $container=$('.sortable-masonry .items-container');
			var $filter=$('.filter-btns');
	
			$container.isotope({
				filter:'*',
				 masonry: {
					columnWidth : '.masonry-item.small-column'
				 },
				animationOptions:{
					duration:500,
					easing:'linear'
				}
			});
			
	
			// Isotope Filter 
			$filter.find('li').on('click', function(){
				var selector = $(this).attr('data-filter');
	
				try {
					$container.isotope({ 
						filter	: selector,
						animationOptions: {
							duration: 500,
							easing	: 'linear',
							queue	: false
						}
					});
				} catch(err) {
	
				}
				return false;
			});
	
	
			winDow.on('resize', function(){
				var selector = $filter.find('li.active').attr('data-filter');

				$container.isotope({ 
					filter	: selector,
					animationOptions: {
						duration: 500,
						easing	: 'linear',
						queue	: false
					}
				});
			});
	
	
			var filterItemA	= $('.filter-btns li');
	
			filterItemA.on('click', function(){
				var $this = $(this);
				if ( !$this.hasClass('active')) {
					filterItemA.removeClass('active');
					$this.addClass('active');
				}
			});
		}
	}
	
	enableMasonry();


	//Price Range Slider
	// if($('.price-range-slider').length){
	// 	$( ".price-range-slider" ).slider({
	// 		range: true,
	// 		min: 120,
	// 		max: 500,
	// 		values: [ 120, 300 ],
	// 		slide: function( event, ui ) {
	// 		$( "input.property-amount" ).val( ui.values[ 0 ] + " - " + ui.values[ 1 ] );
	// 		}
	// 	});
		
	// 	$( "input.property-amount" ).val( $( ".price-range-slider" ).slider( "values", 0 ) + " - $" + $( ".price-range-slider" ).slider( "values", 1 ) );	
	// }


    // Progress Bar
	if ($('.count-bar').length) {
		$('.count-bar').appear(function(){
			var el = $(this);
			var percent = el.data('percent');
			$(el).css('width',percent).addClass('counted');
		},{accY: -50});

	}


	// page direction
	function directionswitch() {
	  	if ($('.page_direction').length) {

	    	$('.direction_switch button').on('click', function() {
			   $('body').toggleClass(function(){
			      return $(this).is('.rtl, .ltr') ? 'rtl ltr' : 'rtl';
			  })
			});
	  	};
	}


	//nice select
	$(document).ready(function() {
      $('select:not(.ignore)').niceSelect();
    });

    
    //Jquery Spinner / Quantity Spinner
	if($('.quantity-spinner').length){
		$("input.quantity-spinner").TouchSpin({
		  verticalbuttons: true
		});
	}



	/*	=========================================================================
	When document is Scrollig, do
	========================================================================== */

	jQuery(document).on('ready', function () {
		(function ($) {
			// add your functions
			directionswitch();
		})(jQuery);
	});



	/* ==========================================================================
   When document is Scrollig, do
   ========================================================================== */
	
	$(window).on('scroll', function() {
		headerStyle();
	});

	
	
	/* ==========================================================================
   When document is loaded, do
   ========================================================================== */
	
	$(window).on('load', function() {
		handlePreloader();
		enableMasonry();
	});

	

})(window.jQuery);    







$('.gmgr-serve-carousel').owlCarousel({
loop:true,
center:true,
margin:20,  // ðŸ”¥ THIS creates side visible items
items:3,
smartSpeed:600,
autoplay:true,
autoplayTimeout:3500,

responsive:{
0:{
items:1,

},
768:{
items:2,
},
1200:{
items:3,
}
}
});

/* NAV */

$('.gmgr-serve-next').click(function(){
$('.gmgr-serve-carousel').trigger('next.owl.carousel');
});

$('.gmgr-serve-prev').click(function(){
$('.gmgr-serve-carousel').trigger('prev.owl.carousel');
});




$('.gmgr-hero-carousel').owlCarousel({
items:1,
loop:true,
autoplay:true,
autoplayTimeout:5000,
smartSpeed:800,
dots:false,
nav:false
});

/* custom nav */

$('.gmgr-hero-next').click(function(){
$('.gmgr-hero-carousel').trigger('next.owl.carousel');
});

$('.gmgr-hero-prev').click(function(){
$('.gmgr-hero-carousel').trigger('prev.owl.carousel');
});



document.addEventListener("DOMContentLoaded", function(){

const counters = document.querySelectorAll(".count-text");

counters.forEach(counter => {

let target = +counter.getAttribute("data-stop");
let speed = +counter.getAttribute("data-speed");

let count = 0;
let increment = target / (speed / 16); // smooth animation

function updateCount(){

count += increment;

if(count < target){
counter.innerText = Math.floor(count);
requestAnimationFrame(updateCount);
}else{
counter.innerText = target;
}

}

updateCount();

});

});


// // shop page

// async function loadProducts() {
//   try {
//     const API_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
//       ? "http://localhost:5000/api"
//       : "https://" + window.location.hostname + "/api";
//     const res = await fetch(API_URL + "/products");
//     const products = await res.json();

// 	// âœ… ADD THIS LINE
// window.allProducts = products;

//     const container = document.getElementById("product-container");
//     container.innerHTML = "";

//     products.forEach((product, index) => {
//       container.innerHTML += `
//         <div class="col-lg-4 col-md-4 col-sm-12 shop-block">
//           <div class="shop-block-one">
//             <div class="inner-box">
              
//               <figure class="image-box">
//                 <img src="${product.image}" alt="">
//               </figure>

//               <div class="lower-content">
//                 <div class="shape"></div>
                
//                 <h4>${product.name}</h4>
                
//                 <h6>â‚¹${product.price}</h6>
                
//                 <p>${product.description || ""}</p>

// 				<div class="btn-box">
//   <div style="display:flex; gap:10px; align-items:center;">
    
//     <button style="width: 10%;" onclick="decreaseQty('${product._id}')">-</button>
    
//     <span id="qty-${product._id}">1</span>
    
//     <button style="width: 10%;" onclick="increaseQty('${product._id}')">+</button>
    
//     <button class="theme-btn btn-two" style="    padding: 3px 10px !important;
//     font-size: 15px;" onclick="addToCart('${product._id}')">
//       Add to cart
//     </button>
    
//   </div>
// </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       `;
//     });
//   } catch (err) {
//     console.error("Error loading products:", err);
//   }
// }

// loadProducts();

// async function placeOrder() {
//   const API_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
//     ? "http://localhost:5000/api"
//     : "https://" + window.location.hostname + "/api";
    
//   const orderData = {
//     products: [{ productId: "123", quantity: 2 }],
//     totalAmount: 140,
//     customerName: "John",
//     phone: "9999999999",
//     address: "Delhi",
//   };

//   const res = await fetch(API_URL + "/orders/create", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(orderData),
//   });

//   const data = await res.json();
//   alert("Order ID: " + data.orderId);
// }

// let quantities = {};

// function increaseQty(id) {
//   quantities[id] = (quantities[id] || 1) + 1;
//   document.getElementById(`qty-${id}`).innerText = quantities[id];
// }

// function decreaseQty(id) {
//   if ((quantities[id] || 1) > 1) {
//     quantities[id]--;
//     document.getElementById(`qty-${id}`).innerText = quantities[id];
//   }
// }

// // function addToCart(productId) {
// //   const qty = quantities[productId] || 1;

// //   let cart = JSON.parse(localStorage.getItem("cart")) || [];

// //   const item = cart.find(p => p.productId === productId);

// //   if (item) {
// //     item.quantity += qty;
// //   } else {
// //     cart.push({ productId, quantity: qty });
// //   }

// //   localStorage.setItem("cart", JSON.stringify(cart));
// //   alert("Added to cart âœ…");
// // }

    
// function addToCart(productId) {
//   const qty = quantities[productId] || 1;

//   let cart = JSON.parse(localStorage.getItem("cart")) || [];

//   // Find product from already loaded products
//   const product = window.allProducts.find(p => p._id === productId);

//   if (!product) {
//     alert("Product not found");
//     return;
//   }

//   const item = cart.find(p => p.productId === productId);

//   if (item) {
//     item.quantity += qty;
//   } else {
//     cart.push({
//       productId: product._id,
//       name: product.name,
//       price: product.price,
//       image: product.image,
//       quantity: qty
//     });
//   }

//   localStorage.setItem("cart", JSON.stringify(cart));
//   alert("Added to cart âœ…");
// }

// // Cart page Logic

// function loadCart() {
//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const container = document.getElementById("cart-items");

//   container.innerHTML = "";
//   let total = 0;

//   cart.forEach((item, index) => {
//     const itemTotal = item.price * item.quantity;
//     total += itemTotal;

//     container.innerHTML += `
//       <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; border:1px solid #ccc; padding:15px; gap: 10px;
// ">
        
//         <div style="display:flex; align-items:center; gap:15px;">
//           <img src="${item.image}" width="80"/>
//           <div>
//             <h4>${item.name}</h4>
//             <p style="color:black">â‚¹${item.price}</p>
//           </div>
//         </div>

//         <div  style="width: 30%;">
//           <button  style="width: 10%;" onclick="decreaseCartQty(${index})">-</button>
//           ${item.quantity}
//           <button  style="width: 10%;" onclick="increaseCartQty(${index})">+</button>
//         </div>

//         <div style="color:green; font-weight:500">â‚¹${itemTotal}</div>

//         <button onclick="removeItem(${index})" style="color:red; padding: 5px;
//     border-radius: 10px;">Remove</button>

//       </div>
//     `;
//   });

//   document.getElementById("total").innerText = "Total: â‚¹" + total;
// }

// loadCart();

// function increaseCartQty(index) {
//   let cart = JSON.parse(localStorage.getItem("cart"));
//   cart[index].quantity += 1;
//   localStorage.setItem("cart", JSON.stringify(cart));
//   loadCart();
// }

// function decreaseCartQty(index) {
//   let cart = JSON.parse(localStorage.getItem("cart"));
  
//   if (cart[index].quantity > 1) {
//     cart[index].quantity -= 1;
//   }

//   localStorage.setItem("cart", JSON.stringify(cart));
//   loadCart();
// }

// function removeItem(index) {
//   let cart = JSON.parse(localStorage.getItem("cart"));
//   cart.splice(index, 1);
//   localStorage.setItem("cart", JSON.stringify(cart));
//   loadCart();
// }


// ================= API BASE URL =================
const API_BASE =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
    ? "http://localhost:5000/api"
    : "https://tgwcbackend-production.up.railway.app/api";
// const API_BASE = `https://tgwcbackend-production.up.railway.app/api`;


// ================= LOAD PRODUCTS =================
async function loadProducts() {
  try {
    const res = await fetch(API_BASE + "/products");
    const products = await res.json();

    window.allProducts = products;

    const container = document.getElementById("product-container");
    if (!container) return;

    container.innerHTML = "";

    // products.forEach((product) => {
    //   container.innerHTML += `
    //     <div class="col-lg-4 col-md-4 col-sm-12 shop-block">
    //       <div class="shop-block-one">
    //         <div class="inner-box">
              
    //           <figure class="image-box">
    //             <img src="${product.image}" alt="">
    //           </figure>

    //           <div class="lower-content">
    //             <h4>${product.name}</h4>
    //             <h6>₹${product.price}</h6>
    //             <p>${product.description || ""}</p>

    //             <div style="display:flex; gap:10px; align-items:center;">
    //               <button onclick="decreaseQty('${product._id}')">-</button>
    //               <span id="qty-${product._id}">1</span>
    //               <button onclick="increaseQty('${product._id}')">+</button>

    //               <button class="theme-btn btn-two"
    //                 onclick="addToCart('${product._id}')">
    //                 Add to cart
    //               </button>
    //             </div>

    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   `;
    // });
    
    
    
 products.forEach((product) => {
  container.innerHTML += `
    <div class="col-lg-4 col-md-6 col-sm-12 product-card">
      
      <div class="product-box" style="border: 1px dashed;box-shadow: rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px;">

        <!-- IMAGE -->
        <div class="product-img">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <hr>

        <!-- CONTENT -->
        <div class="product-info">
          <h5 class="product-title">${product.name}</h5>
          <p class="product-desc">${product.description || ""}</p>
          <h4 class="product-price">₹${product.price}</h4>

          <!-- QTY + BUTTON -->
          <div class="product-action">
            
            <div class="qty-box">
              <button onclick="decreaseQty('${product._id}')">−</button>
              <span id="qty-${product._id}">1</span>
              <button onclick="increaseQty('${product._id}')">+</button>
            </div>

            <button class="add-btn" onclick="addToCart('${product._id}')">
              ADD TO CART
            </button>

          </div>
        </div>

      </div>

    </div>
  `;
});
  } catch (err) {
    console.error("Error loading products:", err);
  }
}

loadProducts();

// ================= QUANTITY =================
let quantities = {};

function increaseQty(id) {
  quantities[id] = (quantities[id] || 1) + 1;
  document.getElementById(`qty-${id}`).innerText = quantities[id];
}

function decreaseQty(id) {
  if ((quantities[id] || 1) > 1) {
    quantities[id]--;
    document.getElementById(`qty-${id}`).innerText = quantities[id];
  }
}

// ================= ADD TO CART =================
function addToCart(productId) {
  const qty = quantities[productId] || 1;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const product = window.allProducts.find(p => p._id === productId);

  if (!product) {
    alert("Product not found");
    return;
  }

  const item = cart.find(p => p.productId === productId);

  if (item) {
    item.quantity += qty;
  } else {
    cart.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: qty
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showCartPopup(product, qty);
}

function getCartItemCount() {
  const cartItems = window.cart && window.cart.getItems
    ? window.cart.getItems()
    : JSON.parse(localStorage.getItem("cart")) || [];
  return cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
}

function updateCartCount() {
  const count = getCartItemCount();
  const countEls = document.querySelectorAll(".cart-count");
  if (!countEls.length) return;
  countEls.forEach(countEl => {
    countEl.innerText = count;
    if (count > 0) {
      countEl.style.display = "inline-flex";
    } else {
      countEl.style.display = "none";
    }
  });
}

// ================= SHOW AMAZON STYLE CART POPUP =================
function showCartPopup(product, quantity) {
  // Remove existing popup if any
  const existingPopup = document.querySelector('.cart-popup');
  if (existingPopup) {
    existingPopup.remove();
  }

  // Create popup HTML
  const popupHTML = `
    <div class="cart-popup" id="cartPopup">
      <span class="cart-popup-close-icon" onclick="closeCartPopup()">×</span>
      
      <div class="cart-popup-header">
        <div class="cart-popup-header-check">✓</div>
        <div class="cart-popup-header-text">Added to cart</div>
      </div>

      <div class="cart-popup-body">
        <div class="cart-popup-product">
          <div class="cart-popup-img">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="cart-popup-details">
            <h4>${product.name}</h4>
            <p class="cart-popup-qty">Qty: ${quantity}</p>
            <p>₹${(product.price * quantity).toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div class="cart-popup-footer">
        <div class="cart-popup-subtotal">
          Subtotal: <strong>₹${(product.price * quantity).toLocaleString('en-IN')}</strong>
        </div>
        <div class="cart-popup-btn-container">
          <button class="cart-popup-btn cart-popup-btn-cart" onclick="goToCart()">Go to Cart</button>
        </div>
      </div>
    </div>
  `;

  // Insert popup into DOM
  document.body.insertAdjacentHTML('beforeend', popupHTML);

  // Auto-close after 5 seconds
	  setTimeout(() => {
	    const popup = document.getElementById('cartPopup');
	    if (popup) {
	      popup.style.animation = 'slideOut 0.3s ease-out';
	      setTimeout(() => popup.remove(), 300);
	    }
	  }, 5000);
}

function closeCartPopup() {
  const popup = document.getElementById('cartPopup');
  if (popup) {
    popup.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => popup.remove(), 300);
  }
}

function goToCart() {
  window.location.href = 'cart.html';
}

window.addEventListener("load", updateCartCount);

// ================= LOAD CART =================
function loadCart() {
  const container = document.getElementById("cart-items");
  if (!container) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    // We use a Bootstrap row to handle the layout
    container.innerHTML += `
      <div class="card p-3 mb-3 shadow-sm">
        <div class="row align-items-center g-3">
          
          <div class="col-12 col-md-5">
            <div class="d-flex align-items-center gap-3">
              <img src="${item.image}" class="img-fluid rounded" style="width: 80px; height: auto;" alt="Product"/>
              <div>
                <h5 class="mb-1 fw-bold text-wrap">${item.name}</h5>
                <p class="text-muted mb-0">₹${item.price}</p>
              </div>
            </div>
          </div>

          <div class="col-6 col-md-3 d-flex justify-content-start justify-content-md-center align-items-center gap-2">
            <button class="btn btn-sm btn-outline-secondary px-2 py-0" onclick="decreaseCartQty(${index})">-</button>
            <span class="fw-bold mx-1">${item.quantity}</span>
            <button class="btn btn-sm btn-outline-secondary px-2 py-0" onclick="increaseCartQty(${index})">+</button>
          </div>

          <div class="col-6 col-md-4 d-flex justify-content-end align-items-center gap-3">
            <span class="fw-bold">₹${itemTotal}</span>
            <button class="btn btn-sm btn-outline-danger border-0" onclick="removeItem(${index})">
              <i class="bi bi-trash"></i> Remove
            </button>
          </div>

        </div>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
  updateCartCount();
}

loadCart();


// ================= CART ACTIONS =================

function increaseCartQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += 1;

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

function decreaseCartQty(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    // optional: remove if qty = 1 and user clicks -
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

// ================= PLACE ORDER =================
async function placeOrder() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const orderData = {
    products: cart,
    totalAmount: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    customerName: "Guest User",
    phone: "9999999999",
    address: "India"
  };

  const res = await fetch(API_BASE + "/orders/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(orderData)
  });

  const data = await res.json();

  alert("Order Placed ✅ ID: " + data.orderId);
  localStorage.removeItem("cart");
  location.reload();
}

// update header 
// ... (other code above)

// Update Header Style and Scroll to Top
function headerStyle() {
    if ($('.main-header').length) {
        var windowpos = $(window).scrollTop();
        var siteHeader = $('.main-header');
        var scrollLink = $('.scroll-top');
        if (windowpos >= 110) {
            siteHeader.addClass('fixed-header');
            scrollLink.addClass('open');
        } else {
            siteHeader.removeClass('fixed-header');
            scrollLink.removeClass('open');
        }
    }
}

window.headerStyle = headerStyle;  // <-- Added: Expose globally for dynamic calls

headerStyle();  // Initial call

setTimeout(headerStyle, 1000);  // <-- Added: Re-call after 1 second to handle dynamic header load
setTimeout(headerStyle, 1000);  // (Note: This appears duplicated in the file due to edit history)

// ... (other code below)