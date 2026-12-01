# Checkpoint: central integer degeneracies are absolutely thin

For the depressed fixed cubic, use
\[
16\tau=h(3T^2+3u^2+3v^2+h^2+16\kappa)+6Tuv,
\qquad
2q=hT+uv.
\]

On a prescribed nonzero four-distinct level:

* each coordinate hyperplane \(h=0,T=0,u=0,v=0\) has only \(M^{o(1)}\) records;
* the exact square-defect slice \(q=0\) has only \(M^{o(1)}\) records;
* the exact secant determinant
  \[
  \Delta=(u_1-u_2)(u_3-u_4)\bigl((u_3+u_4)-(u_1+u_2)\bigr)
  \]
  vanishes on only \(M^{o(1)}\) records.

The proofs reduce respectively to fixed integer products or positive-definite binary norms.  Every zero-norm exception forces a cross-side or same-side root repetition and disappears on the genuine four-distinct branch.

Thus any superlinear residual may be trimmed so that
\[
hTuvq\Delta\ne0
\]
as exact integers, even when no useful first-prime divisor of the scalar level exists.

Proof: notes/a07-central-hyperplane-and-zero-determinant-cuts.md.

Regression: experiments/a07_central_hyperplane_checks.py.
