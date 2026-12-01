<?php
/**
 * Linya Architects functions.
 *
 * Adds ProfessionalService structured data on the front page.
 */

add_action( 'wp_head', function () {
	if ( ! is_front_page() ) {
		return;
	}
	$studio = array(
		'@context'  => 'https://schema.org',
		'@type'     => 'ProfessionalService',
		'name'      => get_bloginfo( 'name' ),
		'url'       => home_url( '/' ),
		'telephone' => '+63-32-412-7788',
		'address'   => array( '@type' => 'PostalAddress', 'streetAddress' => '21 Gorordo Ave.', 'addressLocality' => 'Cebu City', 'addressCountry' => 'PH' ),
		'knowsAbout' => array( 'Residential architecture', 'Interior architecture', 'Renovation' ),
	);
	echo '<script type="application/ld+json">' . wp_json_encode( $studio ) . "</script>\n";
} );
