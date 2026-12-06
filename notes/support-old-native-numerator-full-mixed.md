# One actual old-lag numerator with simultaneous additive and Mellin oscillation

**Unrestricted scalar E8 OPEN.** This is the actual unmodified \(A_c(E,F)=2(x+y)(xy-s^2)-cs(x-y)^2\), \(x=N_E,y=N_F,\ c=0,\pm1\). It strengthens the [separate additive numerator bound](https://github.com/Su-long-ai/math/blob/0f6974eaf6a9bf703e8b94d599fb80e5f7e8f50c/notes/support-native-numerator-additive-forecasts.md) on the live chart at the same old \(p\mid s\), and is a **simultaneous** additive–Mellin phase on one original numerator. It is not the function \(\mathcal T_i/s\), not a fresh \(p\nmid s\) operator, and not a positive source.

## 1. Exact old chart and the first two digits

Let \(p>3\) be an actual prime dividing the actual lag \(s\). Use the original two abscissa indices \(x,y\bmod p^m\) on \(x,y,z=x+y\) units; the same \(A_c\) is then a unit. Set
\[
 R(x,y)=A_c(x,y;s)/(2xyz)
       =1-\frac{s^2}{xy}-\frac{cs(x-y)^2}{2xyz}.
\]
This is the literal multiplicative correction, in \(1+p\mathbb Z_p\), not a substitute numerator. The additive part of \(A_c\) is a unary gauge on each side plus \(P_{c,s}(z)=2z^3/3+csz^2\), as in the linked note. In \(e_{p^m}(\xi A_c)\chi(A_c)\) the multiplicative unary factors are \(\chi(x),\chi(y)\), the global factor \(\chi(2)\), and the remaining literal factors \(\chi(z)\chi(R)\).

At \(m=1\) this is exactly an additive convolution with \(e_p(2\xi z^3/3)\chi(z)\), extended by zero at \(z=0\), up to the actual unary gauges and \(x,y\) unit restrictions. Its counting norm is \(O(\sqrt p)\) if either base mode is nonprincipal. When \(\xi\ne0\), each Fourier coefficient has nontrivial pole-order-three Artin–Schreier monodromy and at most one additional tame finite Kummer place, so this is the trace formula and [Weil II, Theorem 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0/) with bounded conductor. Pure nonprincipal Mellin is the ordinary Gauss bound. The primitive mixed assertion below is about higher digits, not arbitrary pair-dependent masks in this mod-\(p\) convolution.

At \(m=2\) write \(\chi(1+ph)=e_p(\beta h)\). Then \(\chi(R)=e_p(-c\beta(s/p)(x-y)^2/(2xyz))\) depends only on the *coarse* values of the same \(x,y\). This is true even when \(v_p(s)=1\) and \(c\ne0\). In the top-digit Fourier transform at a fixed coarse pair the surviving row and column frequencies (up to the sign convention of the transforms) are both
\[
                     2\xi z^2+\beta/z\pmod p .
\]
For every fixed row frequency the candidate \(z\)'s satisfy a nonzero cubic equation when \((\xi,\beta)\not\equiv(0,0)\bmod p\); the same on columns. Each surviving entry has absolute value \(p\), so the counting norm is at most \(3p\), even with arbitrary additional *coarse pair* weights of modulus at most one. No higher-digit pair mask is allowed in this claim. In particular the apparent deformation of \(A_{1}\) and \(A_{-1}\) at \(p^2\) does not create extra independent top frequencies: the same \(z\) and same derivative govern all three \(c\)'s.

## 2. Prime powers beyond the square

Let \(m\ge2\), with at least one of \(\xi,\beta\) a \(p\)-adic unit; here \(\chi(1+h)=e_{p^m}(\beta\log(1+h))\) on \(1+p\mathbb Z_p\). Use the usual Teichmüller \(\omega(z)\) on a fixed coarse unit class. After the unary gauges, the phase on that class is
\[
 F(x,y)=\xi P_{c,s}(z)+\beta\log(z/\omega(z))+\beta\log R(x,y)
\]
with an additional tame coarse phase. Its actual mixed derivative \(H=F_{xy}\) satisfies
\[
   H\equiv4\xi z-\beta/z^2\pmod p.
                                                               \tag{1}
\]
This derivative uses the actual \(p\)-adic correction \(R\); discarding all of that correction modulo \(p^m\) when \(v_p(s)=1\) would be wrong. If \(\xi=0\bmod p,\beta\ne0\bmod p\), or vice versa, \(H\) is a unit on the whole chart. In these cases the counting norm is \(O(p^{m/2})\), including a nonprimitive second mode and an arbitrary additional coarse pair weight. The same holds in the mixed case off the at most three bad sum residues \(4\xi z^3=\beta\). For clarity, the lift statement being used is as follows: on an \(H\)-unit residue block a derivative equation for the other coarse letter is bounded-to-one by its unit derivative, and Hensel preserves that count at each later digit. For \(m=2k\) the two top \(k\)-digit transforms give a matrix with entries of modulus \(p^k\) of uniformly bounded row and column degree. For \(m=2k+1\) retain one middle digit each side; the residual \(p\)-by-\(p\) Fourier block has nonzero mixed coefficient, with only unary phases otherwise, and norm \(\sqrt p\). In the unreduced base operator the first-derivative equation has degree at most three by §1. This proves the stated primitive estimates on the original live chart, not the false ungated square-root estimate at the additive Airy axis \(z=0\bmod p\).

There is also a uniform bound for a primitive mixed mode on the **whole** live chart, with no deletion of the bad sum roots: its norm is \(O(m p^{2m/3})\). Indeed at every residue root of \(H\) in (1) one has \(H_x\equiv H_y\equiv12\xi\ne0\). For each \(\nu\ge1\), prescribing one letter modulo \(p^\nu\) leaves at most three candidates for the other with \(H=0\bmod p^\nu\), by Hensel. Put \(r=\lceil m/3\rceil\). On the tail \(v_p(H)\ge r\), its row and column degrees in the *full counting* matrix are \(O(p^{m-r})\), so its norm is \(O(p^{2m/3})\).

For \(1\le \nu<r\) restrict to \(v_p(H)=\nu\) and work in the at most three neighboring boxes modulo \(p^\nu\) at each row/column box. Set \(x=x_0+p^\nu u,\ y=y_0+p^\nu v\) and remove, as true unitary gauges in that box, the two unary restrictions \(F(x,y_0),F(x_0,y)\) and their shared constant. Let \(F_*\) be the remaining mixed difference divided by \(p^{3\nu}\). This is integral analytic on the box. The quadratic mixed term before division is \(p^{2\nu}uv H(x_0,y_0)\), divisible by \(p^{3\nu}\); log coefficients of total degree \(d\ge3\) have denominator valuation at most \(\lfloor\log_p d\rfloor\) before their \(p^{\nu d}\) factor (expand the log of a unit divided by its center). For \(p>3,\nu\ge1\), this is enough for integrality, and all terms \(d\ge4\) vanish modulo \(p\) after division. In particular
\[
 F_*(u,v)\equiv h\,uv+6\xi(u^2v+uv^2)\pmod p,\qquad
 h=H(x_0,y_0)/p^\nu\pmod p,\qquad (F_*)_{uv}=H/p^\nu.
\]
The residual conductor is \(p^\ell\), \(\ell=m-3\nu\ge1\); the exact stratum is the coarse restriction \((F_*)_{uv}\ne0\bmod p\). If \(\ell\ge2\), its derivative equation mod \(p\) has degree at most two and unit derivative on the stratum, so the same nondegenerate lift bounds this reduced block by \(O(p^{\ell/2})\). When \(\ell=1\), the displayed residual polynomial is a sum-cubic after unary gauges. Its exclusion \(h+12\xi(u+v)=0\) deletes only one sum antidiagonal; the ordinary cubic bound again gives \(O(\sqrt p)\). Any externally imposed coarse pair weight on the original \(x,y\bmod p\) is already constant in this block, so it does not destroy that last assertion.

In the actual block \(u,v\) range modulo \(p^{m-\nu}\), not just \(p^\ell\). Repeated fibres multiply the counting norm by exactly \(p^{2\nu}\) before any further unary restrictions (those can only decrease it), so the bound for the \(\nu\)-layer is \(O(p^{2\nu+\ell/2})=O(p^{m/2+\nu/2})\). Sum strata, the true \(H\)-unit part, and the tail. This yields the claimed \(O(m p^{2m/3})\) on the full live old-prime chart. The proof permits additional coarse pair weights depending only on \(x,y\bmod p\) for \(m\ge2\), but once the highest digits themselves choose the mask the transform proof does not apply.

## 3. Exact physical conditional null, not an original lower

In a coarse physical old-\(s\) class on the [unramified three-actual-\(N\) chart](https://github.com/Su-long-ai/math/blob/962c8d8ea7bddf8d794fcddf624e5f36d1abde2b/notes/support-original-old-prime-trace-spectrum.md), fix the two raw shore classes modulo \(p^{m-1}\) and the common actual lag modulo \(p^m\), and take the uniform **finite physical** lifts. Each side’s three top \(N\)-digits are independent and free by that actual reciprocal Hensel chart. For this single \(A_c\), its un-gauged primitive mixed phase, with the same \(\xi,\beta\), has the conditional mean equal to its coarse constant times
\[
                  {\bf1}_{\,\xi A_0(x,y;0)+\beta=0\bmod p}.
\]
This follows from the genuine gradient of \(A_0(x,y;0)=2xy(x+y)\) on the live chart; its two derivatives do not vanish together for \(p>3\). Thus pure primitive additive or pure primitive Mellin has exact *zero* conditional physical mean here, and mixed modes have the particular nontrivial structural null. On an additional exact finer receiver class this law may change, and no sparse integer roster is identified with its completion. The spectral comparison is a genuine weighted upper on the stated complete counting kernel and its restrictions; after folding original integer weights one still needs the actual relevant old weight atom. None of these estimates supplies a signed surplus on those same original physical weights.

[Exact native mixed-digit regression](https://github.com/Su-long-ai/math/blob/17c1d65832fb16f4de9d17e15ef4c7596734a65c/experiments/support-old-native-numerator-mixed.js): 72,576 literal first-lift phases, 18,144 actual prime-square null and correction checks, 26,730 top frequency groups, 720 scaled cubic identities in 180 real finite critical boxes, and 1,440 exact spectator period reductions. Run `node experiments/support-old-native-numerator-mixed.js`. These computations check all three (c)'s and (v_p(s)=1) as well as deeper old lags, not a putative original excess.
