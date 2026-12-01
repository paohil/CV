<?php
/**
 * Studio Kilos functions.
 *
 * Adds ExerciseGym structured data (name, address, opening hours) on the front page.
 */

add_action( 'wp_head', function () {
	if ( ! is_front_page() ) {
		return;
	}
	$gym = array(
		'@context'     => 'https://schema.org',
		'@type'        => 'ExerciseGym',
		'name'         => get_bloginfo( 'name' ),
		'url'          => home_url( '/' ),
		'address'      => array( '@type' => 'PostalAddress', 'streetAddress' => '118 Valero St., Salcedo Village', 'addressLocality' => 'Makati', 'addressCountry' => 'PH' ),
		'openingHours' => array( 'Mo-Fr 06:00-21:00', 'Sa 07:00-13:00' ),
		'priceRange'   => '₱650 – ₱5,900',
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $gym, JSON_UNESCAPED_UNICODE ) . "</script>\n";
} );
