# Heavy scalar levels must disperse in ordinary defects and nonzero resultants

Let (A\subset[1,M]\cap\mathbb Z), (|A|=n), (M\asymp n^2), and let (P\in\mathbb Z[X]) be a fixed cubic. Work with any marked subfamily \(\mathcal R\) of ordered four-distinct records
\[
r=(x,y,z,w)\in A^4
\]
in the sign pattern \(+--+\). Put
\[
 t=P(x)-P(y)-P(z)+P(w),\quad h=x-y-z+w,
\]
\[
 q=x^2-y^2-z^2+w^2,
\]
and
\[
 R=(x-y)(x-z)(w-y)(w-z)\ne0.
\]
Write \(m_t,m_{t,h},m_{t,h,q},m_{t,R}\) for the corresponding marked multiplicities. The marking may depend on the input, a Fourier band or the prime supplied by the heavy-mass inverse.

## 1. Two collision budgets

Because the marked counts are pointwise dominated by the full counts,
\[
 \sum_{t,h}m_{t,h}^2
 \le
 \int_{\mathbb T^2}\left|\sum_{x\in A}e(\alpha P(x)+\beta x)\right|^8.
\]
The coefficient-uniform two-phase sixth moment from
`uniform-moment-defect-plane.md`, applied to \((P(x),x)\), is
\[
 \int_{\mathbb T^2}\left|\sum_{x\in A}e(\alpha P(x)+\beta x)\right|^6
 \ll_{P,\eta}M^\eta n^3.
\]
Using \(\|F\|_\infty\le n\),
\[
 \boxed{\sum_{t,h}m_{t,h}^2\ll_{P,\eta}M^\eta n^5.} \tag{1}
\]

For the complete lower-moment vector, write
\(P(X)=aX^3+bX^2+cX+d\).  Then
\[
 a\ell_3=t-bq-ch,
\]
where \(\ell_3=x^3-y^3-z^3+w^3\), and the four-point resultant identity gives
\[
 h^4+3q^2-4h\ell_3=12R.
\]
Thus fixed \((t,h,q)\) fixes the nonzero resultant.  The theorem in
`fixed-resultant-shapes.md` gives every fixed \((t,R)\)-fibre size
\(O_{P,\eta}(M^\eta)\). Hence
\[
 \boxed{\sum_{t,h,q}m_{t,h,q}^2\ll_{P,\eta}M^\eta n^4,} \tag{2}
\]
and also
\[
 \boxed{\max_{t,R}m_{t,R}\ll_{P,\eta}M^\eta,\qquad
 \sum_{t,R}m_{t,R}^2\ll_{P,\eta}M^\eta n^4.} \tag{3}
\]

## 2. Effective support on one scalar level

For \(m_t>0\), define
\[
 {\mathsf H}(t)=\frac{m_t^2}{\sum_hm_{t,h}^2},\qquad
 {\mathsf D}(t)=\frac{m_t^2}{\sum_{h,q}m_{t,h,q}^2},\qquad
 {\mathsf R}(t)=\frac{m_t^2}{\sum_Rm_{t,R}^2}.
\]
These inverse-collision quantities are at most the corresponding cardinality supports. From (1)--(3),
\[
 \sum_t\frac{m_t^2}{{\mathsf H}(t)}\ll M^\eta n^5, \tag{4}
\]
\[
 \sum_t\frac{m_t^2}{{\mathsf D}(t)}
 +\sum_t\frac{m_t^2}{{\mathsf R}(t)}
 \ll M^\eta n^4. \tag{5}
\]
Therefore for \(L,K\ge1\),
\[
 \sum_{m_t\ge L,\ {\mathsf H}(t)\le K}m_t
 \ll M^\eta\frac{Kn^5}{L}, \tag{6}
\]
while
\[
 \sum_{m_t\ge L,\ {\mathsf D}(t)\le K}m_t
 +\sum_{m_t\ge L,\ {\mathsf R}(t)\le K}m_t
 \ll M^\eta\frac{Kn^4}{L}. \tag{7}
\]
The fixed-resultant multiplicity also gives the pointwise statement
\[
 \boxed{\#\{R:m_{t,R}>0\}\gg_{P,\eta}M^{-\eta}m_t.} \tag{8}
\]

## 3. Apply this to the genuine fixed-ratio heavy branch

The fixed-ratio heavy-mass inverse supplies a prime-marked four-distinct family of total mass
\[
 H_{\rm mark}=n^{4-o(1)}
\]
supported on underlying scalar levels whose full multiplicity exceeds
\(n^{1+\delta/2-o(1)}\).  Hence the number of possible marked levels is at most
\[
 V\le n^{3-\delta/2+o(1)}.
\]
The prime marking need not retain that multiplicity level by level.  Discard marked levels with
\[
 m_t<H_{\rm mark}/(2V)=n^{1+\delta/2-o(1)}.
\]
They contain at most half the marked mass.  A subfamily of mass \(n^{4-o(1)}\) remains with the marked threshold
\[
 L_{\rm mark}=n^{1+\delta/2-o(1)}. \tag{9}
\]

Fix \(\varepsilon>0\) and take the harmless \(\eta\) much smaller.  Applying (6)--(7) to this trimmed family shows that, after discarding only \(o(n^4)\) further records, every surviving heavy level carrying retained mass has
\[
 \boxed{{\mathsf H}(t)\ge n^{\delta/2-\varepsilon},} \tag{10}
\]
\[
 \boxed{{\mathsf D}(t)\ge n^{1+\delta/2-\varepsilon},\qquad
 {\mathsf R}(t)\ge n^{1+\delta/2-\varepsilon}.} \tag{11}
\]
By (8), the resultant-cardinality conclusion is pointwise on every trimmed heavy level.

There are also global versions.  Cauchy with (1)--(2) gives
\[
 \#\{(t,h):m_{t,h}>0\}\ge n^{3-o(1)}, \tag{12}
\]
\[
 \#\{(t,h,q):m_{t,h,q}>0\}\ge n^{4-o(1)}. \tag{13}
\]
Moreover the mass in full \((t,h,q)\)-cells of multiplicity at least \(n^\varepsilon\) is
\[
 O(M^\eta n^{4-\varepsilon}),
\]
so almost all marked records are in subpower full-moment fibres.

Thus a fixed-power residual cannot be carried by a small ordinary-carry menu, even with very unequal weights.  The high branch is forced to be broad in \(h\), broader in \((h,q)\), and nearly injective in the nonzero resultant.

## 4. Clean the resultant off-diagonal further

The existing resultant corollaries pay, globally at one scalar level, pairs with

* \(R-R'\) in any prescribed set of at most \(K\) integers;
* \(\min(|R|,|R'|)/\gcd(|R|,|R'|)\le K\);

at cost \(O_{P,\eta}(K M^\eta n^4)\).  Equal resultants cost \(O(M^\eta n^4)\), and the branch where a nonzero cross-gap of one block divides the partner resultant costs \(O(M^\eta n^5)\).

Hence if a scalar contribution is really \(n^{5+\delta}\), choose
\[
 K=n^{1+\delta/2}.
\]
After deleting \(o(n^{5+\delta})\) collisions one may impose
\[
 |R-R'|>n^{1+\delta/2-o(1)}, \tag{14}
\]
\[
 \frac{\min(|R|,|R'|)}{\gcd(|R|,|R'|)}
 >n^{1+\delta/2-o(1)}, \tag{15}
\]
together with the nondividing cross-gap condition.

## 5. Strategic consequence

The latest handoff listed a missing short-carry forcing statement.  Equations (10)--(13) show that this is the wrong shape on the genuine fixed-ratio branch: a counterexample is forced to have many ordinary defects, not few.

The next useful forcing statement should exploit that broadness.  Two concrete targets remain:

1. use
   \[
   h^4+3q^2-4h\ell_3=12R
   \]
   over the \(n^{4-o(1)}\) occupied full-moment cells to force repeated arithmetic structure among the widely separated resultants;
2. build a large-sieve or signed-incidence estimate directly across the \(n^{3-o(1)}\) occupied \((t,h)\) cells while retaining the first-prime mark.

The second target is where the peer Type-II dispersion ideas become genuinely relevant.  Merely proving concentration into \(M^{o(1)}\) ordinary defects would contradict the necessary structure above rather than close it.

Exact finite regressions are in
`experiments/heavy_level_defect_dispersion_checks.py`.
