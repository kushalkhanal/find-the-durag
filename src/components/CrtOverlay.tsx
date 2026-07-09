/* ============================================================================
   CRT OVERLAY — scanlines + vignette + soft glow over the game stage.
   Pure CSS (see .crt-* classes in index.css), zero pointer events.
   Delete this component (or its usage) to remove the cabinet effect.
   ============================================================================ */

export function CrtOverlay() {
  return (
    <>
      <div className="crt-glow" />
      <div className="crt-overlay" />
      <div className="crt-vignette" />
    </>
  )
}
