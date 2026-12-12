# True same-sign four-root digit charts supplied from the original signed winner

**Conditional supply in the critical near-sixth model; not the
unrestricted eighth-moment upper.** A real physical winner now
supplies a **source-only early affine digit chart** at any modulus
at a suitable scale. The four true positive roots all lie in
one chart, and the four true negative roots all lie in another
chart with the *same* slope. No replacement roots, modular-only
score equality, or angular cutoff inside the literal true-count
identity is used.

Let \(f\) be fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\),
\(n=|X|\), \(M=n^{2+o(1)}\), and assume
\[
 T=T_8(X)=n^{6-o(1)},\qquad |k f(X)|\le n^{2+o(1)}
                         \quad\text{for every fixed }k.
\]
Use \(L=n^{o(1)}\) for a changing power loss and
\(H(d)=\int|F_X(\theta)|^4|F_X(\theta+d)|^4\,d\theta\).
Fix a prime \(p\asymp n^\beta\), any fixed \(0<\beta<1/2\).
One can instead take \(p=\sqrt n\,n^{-o(1)}\) with enough
subpower slack, as specified below. The chosen \(p\) need not be
typical. For an actual root \(x\), write \(r_x=x\bmod p\) in
\([0,p)\), \(s_x=\lfloor x/p\rfloor\bmod p\). Fix arbitrarily
one digit shear \(G:\mathbf F_p\to\mathbf F_p\), common throughout.

**Claim.** At every real winner \(H(d)\ge T/L\), the following
proper true ordered octets carry signed real numerator
\(\gg H(d)/p^5\) with *unit weights*:
- their four positive raw radix points lie in one set
  \(s+G(r)+u r=a\), and their four negative points in one set
  \(s+G(r)+u r=b\), for a single \(u\in\mathbf F_p\);
- all four points on either same-sign shore have different
  first raw digits;
- all eight actual integer roots are distinct;
- the two full actual cubic scores are equal **in the integers**;
- the phase is \(e(d(f(P_2)+f(P_3)-f(Q_2)-f(Q_3)))\) at the
  original real \(d\).

Precisely, one uses only the projection cells whose actual
occupancy was at most \(2n/p\), fixed independently of \(d\).
On any accepted source the first two actual roots determine
\(u\) and \(a\) uniquely; \(b\) need not equal \(a\).
The claim does not assert a low-target-root menu, independent
geometric secant readings, or an exponent-five upper.

## Projective averaging controls the actual complex class sums

Let \(R_p\) count nonidentical actual raw pairs with common
digits modulo \(p^2\). The [uniform mixed-grid bound](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md)
gives \(R_p\le Ln^2/p^2\): use integer grid pitch \(p^2\),
\(K\asymp M/p^2\), and Cauchy on the true raw gap squared
multiplicities. We do not assume digit injectivity.

Consider all \(p+1\) linear projection directions of the actual
digit points \( (r_x,s_x+G(r_x))\), with finite choices
\(\ell_u=s+G(r)+u r\) and the extra vertical projection \(r\).
Two distinct digit points collide in exactly one direction,
and two identical digit points collide in every direction.
In a fixed direction write \(z_a(\theta)=F_{X\cap
\{\ell_u=a\}}(\theta)\), \(F=F_X\), and set
\[
 D_u(\theta)=p\sum_a |z_a(\theta)|^2-|F(\theta)|^2
             =p\sum_a|z_a(\theta)-F(\theta)/p|^2.
\]
The weighted projective pair identity gives exactly, with
\(U_{\rm pt}(\theta)=\sum_{\xi\bmod p^2}
                  |F_{X\cap\{\xi\}}(\theta)|^2\),
\[
  \mathbb E_{u\in\mathbf P^1}\,D_u(\theta)
      =\frac{p^2 U_{\rm pt}(\theta)-|F(\theta)|^2}{p+1}
      \le p(n+R_p).                                               \tag{1}
\]
The same identity applies to real \(\theta+d\) and to \(0\).
Discard all heavy cells \(m_a=|X\cap\{\ell_u=a\}|>2n/p\)
in that projection. Their number is at most \(pD_u(0)/n^2\),
by the last squared expression at \(\theta=0\).
This is not a common deletion across the bank.

With \(F'=F(\theta+d)\), consider the actual quartic
\[
 R_u(\theta,d)=p^3
       \sum_{a:\,m_a\le 2n/p}z_a(\theta)^2 z_a(\theta+d)^2 .
\]
On the light cells, \(|z_a|,|F/p|\le2n/p\), so replacing both
complex factors by their respective means incurs at most
\[
       O\big(n^3[\sqrt{D_u(\theta)}+
                   \sqrt{D_u(\theta+d)}]\big)
\]
by a telescoping product and Cauchy in the cell index.
The missing mean from heavy cells is \(O(n^2D_u(0))\).
Thus, uniformly in both **actual real** angles,
\[
 \mathbb E_u\big|R_u(\theta,d)-F(\theta)^2 F'^2\big|
      \ll n^3\sqrt{p(n+R_p)}+n^2p(n+R_p).                       \tag{2}
\]
An identical argument at degree two gives the analogous
same-sign two-true-root projection estimate.

In \(R_u\) remove all terms with two equal radix points on
one shore, regardless of whether the actual roots coincide.
This costs at most \(O(p^3(n+R_p)(2n/p)^2)\) pointwise:
choose the actual colliding pair (six choices of positions)
and the other two actual roots in the same light cell.
The bound (2) absorbs this amount. Call the resulting actual
finite Fourier sum \(\widetilde R_u\).

## Return to the exact original integer conservation and pay repeats

In a physical \(H(d)\) winner the mass where one of
\(|F(\theta)|,|F(\theta+d)|<n^{1-\gamma}\) is
\(O(Ln^{6-2\gamma})\), by Cauchy and
\(\int_{|F|<n^{1-\gamma}}|F|^8\le n^{4-4\gamma}T_4\).
Here \(\gamma>0\) is chosen sufficiently small in terms of
\(\beta\). On the remaining physical angles, (1)–(2) and
Markov give, for a \(1-n^{-\Omega_\beta(1)}\) fraction of
directions,
\(|\widetilde R_u|\ge\frac12|F^2F'^2|\).
Discarding the one vertical direction is harmless.
In particular
\[
 \frac1p\sum_{u\in\mathbf F_p}\int_{\mathbb T}
           |\widetilde R_u(\theta,d)|^2\,d\theta\gg H(d).          \tag{3}
\]
Importantly the left integrates over the **whole** circle
after the nonnegative lower estimate. Its exact expansion is
\(p^5\) times the required real signed original stock, up to
the still possible cross-shore repeated roots. There is one
slope per accepted ordered positive source because two
distinct digit points in a finite common projection cell
must have different first raw digits; their two line
equations determine \(u,a\).

Any repeated actual root between shores forces both four-root
cells to be the same. Cancel that root in the exact equality;
in a light cell of size \(m\), the count is at most
\(mT_6(X_{\rm cell})\ll Lm^5\) by the fourth moment and
\(|F_{\rm cell}|\le m\). Choose the repeated slots in at most
16 ways. The total absolute loss in the normalized (3) is
therefore
\[
            \ll L p^6\sum_{a}m_a^5
                  \ll L p^2 n^5
\]
uniformly per slope. This is a fixed-power loss for
\(\beta<1/2\). It is also an \(o(H(d))\) loss at
\(p=\sqrt n\,n^{-o(1)}\) if the factor below \(\sqrt n\)
is chosen to dominate the measured subpower factors in
\(H(d)/n^6\) and in the repeat price. No same-shore
repeats remain by construction.

## True low-digit lifting and remaining bottleneck

If needed, first delete raw \(p^2\)-residue cells with occupancy
larger than \(L_0 n/p^2\) for a sufficiently large subpower
\(L_0\), independent of the real angles. The root deletion is
\(o(n)\) with as much subpower slack as needed, by
\(\sum m_\xi^2=n+R_p\); it changes all old \(H(d)\) winners
by \(o(H(d))\) using \(\|F_E\|_8^8\ll L|E|^6\).
At \(p=\sqrt n\,n^{-o(1)}\) the resulting actual raw lifts per
full digit point have subpower multiplicity.

Suppose the four target low digits \(r_0,\ldots,r_3\) are
given. Their common intercept \(b\) obeys
\[
 c\equiv\sum_i f(r_i)+p\left[
      b\sum_i f'(r_i)-
       \sum_i f'(r_i)(G(r_i)+u r_i)\right]\pmod{p^2},
\]
because \(c=\sum_i f(P_i)=\sum_i f(Q_i)\) is the true known
source score. If \(\sum_i f'(r_i)\ne0\bmod p\), this determines
\(b\) uniquely modulo \(p\), then the four original target
\(p^2\) residues. The subpower multiplicity condition above
turns the four full residues into subpower-many actual lifts.
No bound on the derivative-zero branch or on the initial
four low-digit candidates is inferred from this decoder.
The chart is genuine and early; the missing early target
low-digit or secant information is still missing.
