# A05 checkpoint — DeltaTau gives the missing square-root operator gain

For the pure-cubic A01 three-code,
\[
\Delta\mathcal A+\Delta\mathcal B=3\,\Delta\Tau.
\]

Fix a switching shift \(\tau=\Delta C\) and a square-sum shift
\[
s=3\,\Delta\Tau.
\]
The character kernel on \((\Delta\mathcal A,\Delta\mathcal B)\) becomes
\[
1_{a+b=s}\chi(a)\chi(b).
\]

Its Fourier eigenvalue is a twisted Jacobi sum
\[
\sum_a\chi(a)\chi(s-a)e_p(\xi a),
\]
so for \(s\ne0\)
\[
\boxed{\|H_{\tau,s,\chi}\|_{\rm op}\ll\sqrt p.}
\]
The same holds at \(s=0\) unless \(\chi\) is the quadratic character. The
only large block is
\[
\chi=\chi_2,\qquad s=0,\qquad r=q,
\]
i.e. in physical variables
\[
\boxed{p\mid\Delta\Tau.}
\]

After pulling back through A01's \((C,\mathcal A,\mathcal B)\) code
(fibre at most \(36\)) and inserting the true conditional weights,
every fixed exact nonexceptional
\[
(\Delta C_{\mathbf Z},\Delta\Tau)
\]
shift contributes only
\[
\boxed{
n^{-1+o(1)}W_p(t)
}
\]
at \(p=n^{2-o(1)}\), a full factor \(n\) better than the previous
fixed-switch bound.

**NEXT:** aggregate these fixed-shift gains using A02's fourth-scale
\((\Delta\Sigma,\Delta\Tau)\) orthogonality, and isolate the sole quadratic
exception \(p\mid\Delta\Tau\).
