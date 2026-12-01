<?php
/**
 * Title: Header
 * Slug: linya/header
 * Categories: header
 * Description: Header section.
 */
?>
<!-- wp:group {"align":"wide","className":"site-header","layout":{"type":"flex"}} -->
<div class="wp-block-group alignwide site-header"><!-- wp:group {"className":"brand","layout":{"type":"flex"}} -->
<div class="wp-block-group brand"><!-- wp:image {"sizeSlug":"full","linkDestination":"none","className":"site-mark"} -->
<figure class="wp-block-image size-full site-mark"><img src="<?php echo esc_url( get_theme_file_uri( 'assets/art/mark.svg' ) ); ?>" alt=""/></figure>
<!-- /wp:image -->

<!-- wp:site-title {"level":0} /--></div>
<!-- /wp:group -->

<!-- wp:group {"className":"header-right","layout":{"type":"flex"}} -->
<div class="wp-block-group header-right"><!-- wp:navigation {"layout":{"type":"flex","justifyContent":"right"}} -->
<!-- wp:navigation-link {"label":"Work","url":"#work","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-link {"label":"Approach","url":"#approach","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-link {"label":"Services","url":"#services","kind":"custom","isTopLevelLink":true} /-->

<!-- wp:navigation-link {"label":"Contact","url":"#contact","kind":"custom","isTopLevelLink":true} /-->
<!-- /wp:navigation -->

<!-- wp:buttons {"layout":{"type":"flex"}} -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#contact">Start a project</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
