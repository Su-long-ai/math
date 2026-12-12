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

## Independent physical CRT and a genuinely early cubic chart

A variant uses two disjoint banks of physical primes \(p>q\)
of comparable size \(P\) (e.g. \(p\in[2P,4P]\),
\(q\in[P,2P]\)). The exact digit point is now
\((r,s)=(x\bmod p,x\bmod q)\), using the canonical representatives
and embedding \([0,q)\) in \(\mathbf F_p\).
A pair of distinct true roots has \(pq\mid x-y\) on only
\(L\) choices of the **pair of primes**, by the literal
integer divisor bound. Consequently a typical pair of primes
has \(R_{p,q}\le Ln^2/P^2\) distinct-root digit-point collisions.
This step does not use low-fold geometry.

Use all \(p^3\) polynomials \(\psi(r)=c_1r+c_2r^2+c_3r^3\)
over \(\mathbf F_p\), with cell \(\ell_\psi(r,s)=s+\psi(r)\).
For \(r\ne r'\), the values of \(\psi(r)-\psi(r')\) are uniform
as its coefficients vary. If \(r=r'\) but \(s\ne s'\), the
points never coincide; equal points always coincide.
Since the contribution of the excluded same-\(r\), different-\(s\)
pairs need not have a positive complex sign, use the bound
\[
  \mathbb E_\psi D_\psi(\theta)
   =pU_{\rm pt}(\theta)-U_r(\theta)
   \le p(n+R_{p,q}),\qquad
  U_r(\theta)=\sum_{a\bmod p}|F_{X\cap\{r=a\}}(\theta)|^2\ge0,
\]
where \(U_{\rm pt}\) is defined on actual \((p,q)\) points.
To see the displayed identity, count pairs with different
\(r\) at probability \(1/p\) and identical joint points at
probability one, and subtract \(|F|^2\).
The same proof of (2)–(3) works. After removal of duplicate
digit points within each shore, all four \(r\)'s in one
chart cell are distinct, and the four actual source roots
interpolate the unique polynomial \(\psi\) up to its constant
(intercept). Consequently the normalized stock price here is
\(p^6/p^3=p^3\), not \(p^5\).
The proper cross-repeat bound \(Lp^2n^5\) is unchanged,
so this is a proved proper supply near-sixth with \(P\)
below \(\sqrt n\) by suitable slack.

There is also a simpler target lift statement. Given its four
low residues \(r_i'\), put \(s_i'=[b-\psi(r_i')]_p\).
The true score requires
\(\sum_i f(s_i')\equiv c\bmod q\).
On each of at most five intervals in the canonical \(b\in[0,p)\)
where the wraps are fixed, this is a cubic polynomial in \(b\)
of leading coefficient \(4\operatorname{lc}(f)\ne0\bmod q\).
As \(p/q\) is bounded there are \(O_f(1)\) actual \(b\)'s.
This then gives the individual full true \(pq\) residues.
Unlike the preceding high-digit linear decoder it has no
derivative-zero exception. To count actual raw lifts one
must still prove or supply a suitable raw lift cap.

## Pricing the already-exact polynomial extrapolation, not modular aliases

Fix \(q\) and an actual source/target word, and interpolate the
unique true rational polynomials \(\Phi_P,\Phi_Q\) of degree
at most three through \((P_i,[P_i]_q)\), \((Q_i,[Q_i]_q)\).
At every accepted \(p\), their **nonconstant coefficients**
agree modulo \(p\); the interpolation denominators are units
because the four low raw residues on each shore are distinct.
If \(\Phi_Q-\Phi_P\) is not truly constant, any one nonzero
cleared nonconstant coefficient difference supplies only \(L\)
prime divisors \(p\). This cheap visibility estimate is **one**
prime divisor loss, not three; see the boundary below.

Suppose now \(\Phi_Q-\Phi_P\) really is constant.
Write the common positive degree as \(d\).
For \(d\ge2\), if the four source roots are pairwise distinct
modulo \(q\), the source interpolation gives
\(\Phi_P(z)\equiv z\bmod q\). In particular every nonconstant
coefficient of degree \(\ge2\) has positive \(q\)-valuation,
and the same is true for \(\Phi_Q\).
After selecting just **one actual target root**, its intercept
is fixed. For any rational polynomial \(\Phi=G/D\) of degree
\(d\) in primitive integral form, solutions of
\(\Phi(x)\in[0,q)\cap\mathbb Z\) number at most
\[
                   L(1+(q/|g_d|)^{1/d}),\qquad
                         g_d=\operatorname{lc}(G).              \tag{4}
\]
Here the coefficients have polynomial height, because the
interpolations do. For completeness, at each \(p_0^e\Vert D\),
the polynomial \(G\) is primitive at \(p_0\). Factoring over
\(\overline{\mathbf Q}_{p_0}\), Gauss's lemma says its leading
valuation and the nonintegral-root valuations cancel in the
value at an integral \(x\). If \(p_0^e\mid G(x)\), some
integral root is within \(p_0^{-e/d}\) of \(x\).
Each such ball meets the integers in at most one residue
modulo \(p_0^{\lceil e/d\rceil}\); CRT gives only \(L\)
classes of pitch at least \(D^{1/d}\).
The real interval condition \(|G(x)|\le qD\) puts \(x\)
within distance \((qD/|g_d|)^{1/d}\) of some complex root
and hence in one of at most \(d\) real intervals of this length
up to a factor two. This proves (4).
In our good-\(q\) case \(q\mid g_d\) holds even if reducing
the rational denominator after adding the unknown intercept:
the nonconstant leading coefficient has positive
\(q\)-valuation in lowest terms, and its numerator in any
common-denominator presentation is divisible by \(q\).
Therefore once one actual target root is fixed the other
three have \(L\) choices. This costs \(Ln^5\) over all sources.

If the source does have a repeated raw residue modulo \(q\),
the average number of such **proper actual sources** in the
\(q\)-bank is at most \(Ln^4/P\), by the true integer divisor
bound on that pair. Without the leading-numerator improvement,
(4) still costs \(Lq^{1/d}\) per target after one root fixes
the intercept. Choose only two further targets by this
bound and solve the last by the true cubic score (at most
three roots). The resulting averaged count is
\(Ln^5 P^{2/d-1}\le Ln^5\) for \(d\ge2\).

For positive degree one, the common rational slope \(A/D\)
of \(\Phi_P,\Phi_Q\) is known from the true source, and every
target belongs to one raw \(D\)-pitch row of length \(O(q)\),
since \(|s_i-s_j|\le q\). At critical low fold the uniform
raw-grid bound gives at most \(L\sqrt{qn}\) true ordered
raw pair selections in such a pitch/window (uniformly in
\(D\)), at most \(O(q)\) third raw positions after choosing
the pair, and at most three completions from the exact score.
Across all actual sources this is \(Ln^4q\sqrt{qn}\),
a power saving against a near-sixth \(T\) for \(q\le\sqrt n\,L\).
For degree zero each shore is contained in a raw residue
class modulo \(q\). By the same all-grid bound the cell
counts \(m_a\) satisfy \(\sum m_a^2\ll Ln^2/q\), and hence
\(\sum m_a^4\ll Ln^4/q^2\). Any source only needs target
choices of two roots in one raw \(q\)-cell, followed by a
binary-score divisor count for the last pair. On the
positive tail of the original fixed cubic this has no
reflected central exception; in a signed recut the finitely
many exceptional centers require their ordinary separate
accounting. The resulting count \(Ln^6/q^3\) is also
power-small at \(q\asymp n^{1/2-o(1)}\).

**What is not proved.** The true extrapolation estimates in
this section only pay pairs for which the polynomial
coefficient differences have already vanished in the
integers. The chart lower supply is \(T/P^3\) **before**
normalization. The generic literal divisor estimate just
given only bounds the modular-only surviving inventory by
\(LT/P\). The three coefficient differences are tested at
the **same** prime; treating them as independent prime
divisibility events would falsely recover the missing
factor \(P^2\). No near-sixth endpoint contradiction or
general eighth-moment upper follows from this exact
residual calculation by itself.
