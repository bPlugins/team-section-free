<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

// Saved attributes are read by name: extract() would let them replace $id, $attributes or even $this.
$tsb_align = $attributes['align'] ?? '';
$tsb_align = in_array( $tsb_align, [ 'wide', 'full', 'left', 'center', 'right', 'none' ], true ) ? $tsb_align : '';
$tsb_id    = wp_unique_id( 'tsbTeamMembers-' );
?>
<div
    <?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes( [ 'class' => "align$tsb_align" ] ); ?>
    id='<?php echo esc_attr( $tsb_id ); ?>'
    data-attributes='<?php echo esc_attr( \TSB_Block_Data::json( $attributes ) ); ?>'
></div>