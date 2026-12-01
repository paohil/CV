<?php
/**
 * Brightside Dental functions.
 *
 * Adds Dentist + FAQPage structured data on the front page, so search engines and
 * AI answer engines can read the clinic's details and FAQ directly.
 */

add_action( 'wp_head', function () {
	if ( ! is_front_page() ) {
		return;
	}
	$faq = array(
		'Do you accept HMOs?'                  => 'Yes. We accept most major HMOs for checkups, cleaning and basic treatments.',
		'How often should I get a checkup?'    => 'Every six months for most adults and children.',
		'Is teeth whitening safe?'             => 'Yes, when done by a dentist using professional-grade gels.',
		'What age should my child first visit?' => 'By their first birthday, or within six months of their first tooth.',
	);
	$graph = array(
		array(
			'@type'        => 'Dentist',
			'name'         => get_bloginfo( 'name' ),
			'url'          => home_url( '/' ),
			'telephone'    => '+63-2-8123-4567',
			'address'      => array( '@type' => 'PostalAddress', 'streetAddress' => '45 Maginhawa St.', 'addressLocality' => 'Quezon City', 'addressCountry' => 'PH' ),
			'openingHours' => array( 'Mo-Fr 09:00-19:00', 'Sa 09:00-15:00' ),
		),
		array(
			'@type'      => 'FAQPage',
			'mainEntity' => array_map(
				function ( $q, $a ) {
					return array( '@type' => 'Question', 'name' => $q, 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $a ) );
				},
				array_keys( $faq ),
				$faq
			),
		),
	);
	echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $graph ) ) . "</script>\n";
} );
