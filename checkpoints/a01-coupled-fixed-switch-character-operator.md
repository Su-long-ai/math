# A01 checkpoint — true edge coupling solved at fixed switching frequency

**CLAIM — PROVED.**

For the actual marked-edge code
\[
e\mapsto(C,A,B)
\]
the fibre is at most \(36\).  For every nonprincipal character \(\chi\bmod p\) and every exact switching frequency \(\tau\), the coupled kernel
\[
1_{\Delta C=\tau}\chi(\Delta A)\chi(\Delta B)
\]
has operator norm
\[
\boxed{\le36p}
\]
on every physical marked-edge subfamily.

The model kernel on \(\mathbf F_p^3\) has norm exactly \(p\): one \(C\)-translation contributes a unit phase and the two multiplicative-character directions contribute two Gauss sums of size \(\sqrt p\).  Pullback costs the code fibre \(36\).  Exact integer \(\tau\) is an orthogonal direct sum of modular rectangular compressions.

With the genuine conditional weights,
\[
|C_{p,t,\tau}(\chi)|
\le
36p\sum_e\lambda_e^2
\le
36(p/n^2)W_p(t).
\]

**IMPACT.** The nonseparable first-prime edge matrix is no longer a fixed-\(\tau\) obstruction.  The remaining loss comes solely from summing over many exact switching frequencies.

**NEXT.** Attack the exact switching-frequency distribution
\[
C_{\mathbf Z}(e)=P(x)+P(w)=P(y)+P(z)+t
\]
inside a fixed colored heavy cell.  The first target is a second-moment/additive-energy bound for these exact \(C_{\mathbf Z}\)-values with the genuine row normalization; use the positive-domain two-sum divisor theorem and A09's pair-moment near-diagonal energy rather than a raw cardinality bound.
