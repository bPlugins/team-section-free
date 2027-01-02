<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

// Saved attributes are read by name: extract() would let them replace $id, $attributes or even $this.
$tsbk_align = $attributes['align'] ?? '';
$tsbk_align = in_array( $tsbk_align, [ 'left', 'center', 'right', 'wide', 'full' ], true ) ? $tsbk_align : '';
$tsbk_id    = wp_unique_id( 'tsbTeamMembers-' );
?>
<div
    <?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes( $tsbk_align ? [ 'class' => "align$tsbk_align" ] : [] ); ?>
    id='<?php echo esc_attr( $tsbk_id ); ?>'
    data-attributes='<?php echo esc_attr( \TSBK_Block_Data::json( $attributes ) ); ?>'
></div>