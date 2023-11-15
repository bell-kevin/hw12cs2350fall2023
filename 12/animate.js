$(document).ready(function(){
	$('.bNormal').fadeOut(0);
	$('.bShy').fadeOut(0);
	$('.bScare').hide(0);
	$('h3').fadeOut(0);

	$('.bNormal').delay(40).fadeIn(1000, function(){
		$('.bNormal').animate({
			right: '30%'
		}, 1000, 'linear');
	});

	$('h3').delay(1640).slideDown(1000);

	$('.bNormal').click(function(){
		$('.bNormal').fadeOut(1500);
		$('.bShy').animate({
		height: '100px',
		width: '100px',
		top: '40%'
		}, 1700, function(){
			
			$('.bShy').fadeIn(1000);
			$('.bShy').delay(1000).fadeOut(1000, function(){
				
				$('.bShy').delay(300).animate({
				height: '200px',
				width: '200px',
				right: '10%'
				}, 200, function(){ 
					
					$('.bShy').fadeIn(1000);
					$('.bShy').delay(1000).fadeOut(1000, function(){
						$('.bShy').delay(300).animate({
						height: '300px',
						width: '300px',
						right: '70%',
						top: '60%'
						}, 200, function(){ 
							
							$('.bShy').fadeIn(1000);
							$('.bShy').delay(1000).fadeOut(1000, function(){
								$('.bScare').animate({
								height: '600px',
								width: '600px'
								}, 200);
								$('.bScare').show(0, function(){
									document.getElementById("startScare").innerHTML = "click image to RESET";
								})
							})
						})
					})
				})
			});
		})
	})

	$('.bScare').click(function(){

		$('.bNormal').fadeOut(0);
		$('.bShy').fadeOut(0);
		$('.bScare').hide();
		$('h3').fadeOut(0);
		document.getElementById("startScare").innerHTML = "click image to start";
		$('.bNormal').animate({
			right: '-50%',
		})
		$('.bNormal').delay(40).fadeIn(1000, function(){
			$('.bNormal').animate({
				right: '30%'
			}, 1000, 'linear');
		});

		$('h3').delay(1640).slideDown(1000);
	})
})