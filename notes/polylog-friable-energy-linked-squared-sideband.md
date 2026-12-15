# Linked chirps: a signed source off its moving self-line

2026-12-15 UTC · **Exact source and local obstruction. No target
exponent or global weighted receiver is claimed.**

This continues the [unmasked same-gap chirp](polylog-friable-energy-unmasked-kloosterman-sideband.md).
Keep the same actual positive words and representation weights.
For a physical parallelogram put
\[
a-c=b-d=h,\quad a-b=c-d=k,\quad s=a+d=b+c,
\quad A=4ad,\quad B=4bc,\quad m=B-A=4hk .
\]
Then \(A=s^2-(h+k)^2\) and \(B=s^2-(h-k)^2\).
Work first at an ordinary odd prime \(p\), with \(p\nmid h k sAB\).
The letters \(A,B,m\) in this note denote scalars, not root stocks.
Reversing the labels of the second pair in the two-color supplier
is harmless; no pair or coefficient is resampled.

## 1. An exact common square away from the old anchors

For a unit \(\ell\) define
\(x_+=h\ell+k/\ell\), \(x_-=-h\ell+k/\ell\). The two different
physical readings have exactly the same value
\[
Q(\ell)=x_+^2+A=x_-^2+B
       =s^2+h^2(\ell^2-1)+k^2(\ell^{-2}-1).
\]
There is a nontrivial explicit **real rational** square witness.
Let
\[
 \beta=((s-h)^2-k^2)/s,\qquad
 Y(L)=hL^2+\beta L+h+(k^2-h^2)/s,\qquad
 L_0=(k^2-h^2)/(2hs).
\]
The factorization is an identity over \(\mathbb{Q}\):
\[
 Y(L)^2-\big[h^2 L^4+(s^2-h^2-k^2)L^2+k^2\big]
      =2h\beta (L-1)^2(L-L_0).                                  \tag{1}
\]
It comes from a tangent at \((L,Y)=(1,s)\). In particular
\(Q(L_0)=(Y(L_0)/L_0)^2\) when \(L_0\ne0\); it is positive
because \(A,B>0\). Equivalently the square root can be
taken as \(s+h/L_0-hL_0\), by direct expansion. This is an
exact same-word square, not a
Legendre selection of synthesized points.

The zero cases \(h=0\), \(k=0\), \(h=\pm k\) correspond to
the original gap diagonal or a cross-color equality; the latter
are absent in the macroscopic private coprime stocks. The four exceptional charts \(L_0=\pm1,\pm k/h\) each give
a nonzero quadratic equation in \(h\) once the two actual
roots \(a,b\) are fixed (\(k=a-b,\ s=a+b-h\)). There are
at most eight completions per actual pair, so this whole
exceptional inventory is paid at the true product-diagonal
scale \(O(N_1N_2)\) for weights at most one. This is not a
congruence restriction on independently synthesized roots. A nonzero integer or rational
numerator with height \(T^{O(1)}\) has \(O_c(1)\) ordinary prime
divisors of scale \(p=T^c\). All additional ordinary-prime
conditions on a given retained word can therefore be enforced
with total omitted weight \(O_c(W)\) across the prime bank, so
a typical one of \(\gg p/\log p\) primes keeps nearly all weight.
This never excludes a polynomial fraction at each prime by fiat.

## 2. Exact lambda and offset averages give a positive square

Let \(\chi\) be the quadratic character modulo \(p\), extended
by zero. For a given \(\ell\), in the two physical coordinates
\(x,y\) put \(P=(x+x_+)^2+A\), \(R=(y+x_-)^2+B\).
Average \(\chi(Q(\ell))\chi(1+\lambda)\chi(P+\lambda R)\)
over \(\lambda\in\mathbb F_p^\times\setminus\{-1\}\).
A single complete quadratic-character identity gives
\[
 g_\ell(x,y)
  =\frac{\chi(Q(\ell))}{p-2}
       \big(p\chi(R)\mathbf1_{P=R}-\chi(P)-\chi(R)\big).            \tag{2}
\]
Indeed the full sum is \(p\chi(R)\mathbf1_{P=R}-\chi(R)\),
including \(R=0\), followed by removal of \(\lambda=0\);
the term at \(-1\) is zero. At \(x=y=0\) the result is
\(\mathbf1_{Q(\ell)\ne0}\).

Average (2) uniformly over all \(\ell\ne0\), including the
zero-weight values. Use \(X=x+y\), \(Y=x-y\),
\(\alpha=2k/\ell\), \(\gamma=2h\ell\). The actual main conic is
\[
 (X+\alpha)(Y+\gamma)=m,\qquad \alpha\gamma=m.
\]
Set \(w(v)=\chi((v-m/v)^2/4+B)\); this also equals
\(\chi((v+m/v)^2/4+A)\). It satisfies \(w(v)=w(-v)=w(m/v)\).
On this conic set \(v=X+\alpha\), so \(Y+\gamma=m/v\);
then \(\chi(R)=w(v)\) and \(\chi(Q(\ell))=w(\gamma)\).
For the **probability normalized** Fourier transform in \(x,y\),
put \(\xi=(t+u)/2,\ \eta=(t-u)/2\). At \(t,u\ne0\)
the two tail terms in (2) vanish exactly. As \(\alpha=m/\gamma\),
the separate conic and offset sums are conjugates (using \(\alpha\)
instead of \(\gamma\) in the second sum). Thus
\[
 \widehat{\mathbb E_\ell g_\ell}(t,u)
   = \frac{|S(\xi,\eta)|^2}{p(p-1)(p-2)},\qquad
 S(\xi,\eta)=\sum_{v\ne0}w(v)e_p(\xi v+\eta m/v).                  \tag{3}
\]
The choice of global Fourier sign is immaterial on this square.
In fact the displayed square makes sense on all \((\xi,\eta)\)
even though (3) is asserted for \(t,u\ne0\). Formulas (2)–(3)
use the same word and prime, not a split stock with a new weight.

The quartic representing \(w(v)\) is
\(D(v)=v^4+2(A+B)v^2+m^2\); it has simple nonzero roots
since \(mAB\ne0\) and \(p\) is odd. Standard Weil bounds give
\(|S(\xi,\eta)|\ll \sqrt p\), also at \((0,0)\).
When at least one frequency is nonzero the rational additive
phase has a simple pole, so it is not of Artin–Schreier form.
This upper allows deletion of \(o(p^2)\) individual dual
points from an order-one positive unsigned sum, but it does not
by itself bound the signed retuned coefficient at scale \(1/p\).

## 3. True retuning, fixed axes and moving annihilator

For a nonzero lag vector \(\Delta=(\Delta_1,\Delta_2)\), the
complete probability normalized coefficient is exactly
\[
 C(\Delta)=p^{-2}\sum_{\xi,\eta}|S(\xi,\eta)|^2
     e_p(-\xi\Delta_1-\eta\Delta_2)
   =\sum_{\substack{v,v'\ne0\\v-v'=\Delta_1\\
                   m/v-m/v'=\Delta_2}} w(v)w(v').                \tag{4}
\]
Write \(v_1=2h\), \(v_0=2hL_0=(k^2-h^2)/s\), and choose the
**literal rational retuning**
\[
 \Delta=(v_1-v_0,\ m/v_1-m/v_0).
\]
The real and modular retained words have nonzero \(\Delta_1\),
\(\Delta_2\) and \(\Delta_1\pm\Delta_2\), and \(v_0\ne\pm v_1\).
From the same physical square at \(v_1\) and (1) at \(v_0\),
\(w(v_1)=w(v_0)=1\). The two solutions of (4) are exactly
\((v_1,v_0)\), \((-v_0,-v_1)\): the equations specify the
difference and product and have at most two roots. Both have
weight \(+1\). Thus \(C(\Delta)=2\) exactly.

For the two fixed excluded axes \(\eta=\pm\xi\), write
\[
 R_+(z)=(1+\chi(z^2-4m))\chi(z^2+4A),\quad
 R_-(z)=(1+\chi(z^2+4m))\chi(z^2+4B).
\]
Grouping \(v\) by \(v\pm m/v=z\) yields exactly these signed
fiber counts. Hence the contribution of one axis to (4) is
\(p^{-1}\sum_z R_\pm(z)R_\pm(z-(\Delta_1\pm\Delta_2))\).
In the four-expanded terms the unshifted side is a product of
two or four distinct geometric roots; likewise the shifted
side, because \(ABm\ne0\). If the product were a square, the
two root sets would coincide. They must first have the same
cardinality; then their root sums are zero and respectively
\(2(\Delta_1\pm\Delta_2)\) or \(4(\Delta_1\pm\Delta_2)\),
a contradiction. Thus each entire excluded axis costs
\(O(p^{-1/2})\).

One must also remove the **word-dependent self-line**
\(\eta=\tau\xi\), \(\tau=-\Delta_1/\Delta_2=hL_0/k\).
Its additive retuning is identically one. Completion on it gives
\[
 p^{-1}\sum_{v,v':\,v+\tau m/v=v'+\tau m/v'}w(v)w(v').
\]
The diagonal contributes \(1+O(1/p)\). All other pairs have
\(vv'=\tau m\). The transformed monic quartic for
\(w(\tau m/v)\) has constant \(\tau^4 m^2\), different from
\(m^2\) at the retained primes. Both quartics have simple
roots; their product is not a square, and this other sector
contributes \(O(p^{-1/2})\) by Weil. The three lines have
only the origin in common, whose (4) weight is \(O(1/p)\).
After removing **all three** lines, the retuned (4) is
\(1+O(p^{-1/2})\). Consequently (3), retuned and summed on
this truly off-three-line set, retains
\[
              \frac{W}{p}\big(1+O(p^{-1/2})\big)                 \tag{5}
\]
on actual weighted words valid at \(p\). The scalar in (5)
includes \(p^2/[p(p-1)(p-2)]=(1+O(1/p))/p\).
This is smaller than the unsigned source but is not the
uniform dual principal contribution: replacing \(|S|^2\) by
a constant of size \(p\) assigns only \(O(p^{-2})\) before
the moving-line subtraction, whereas the moving line
then contributes at order \(1/p\), with the opposite
sign in the complement.

A tempting earlier retune \(\Delta=(4h,4k)\) is not (5).
It has just the repeated pair \((2h,-2h)\), so (4) is 1;
its entire main term is on the moving line (same diagonal
argument, with slope \(-h/k\), at primes where its fourth
power is not one). Removing that line leaves only
\(O(p^{-1/2})\) in (4). The rational second witness supplies
the missing second pair and is essential here.


## 3a. Exact diagonal subtraction permits many adaptive affine deletions

Put \(K(\xi,\eta)=|S(\xi,\eta)|^2-\sum_v w(v)^2\).
The globally retuned coefficient (4) is still exactly 2,
since \(\Delta\ne0\). For **every** affine line
\(\eta=\rho\xi+\sigma\), including the moving one, the
centered contribution is \(O(p^{-1/2})\), uniformly.
Completing \(\xi\) leaves the curve
\[
 f_\rho(v)-f_\rho(v')=d,\qquad
 f_\rho(v)=v+\rho m/v,\quad d=\Delta_1+\rho\Delta_2,
\]
and the bounded-degree additive rational phase
\(\sigma(m/v-m/v'-\Delta_2)\). At \(d=0\) the actual
diagonal is canceled term for term, leaving the \(vv'=\rho m\)
component with the nonsquare product from §3. The at-most-two
intersection points contribute \(O(1/p)\).

At \(d\ne0,\ \rho\ne0\), projection to \(z=f_\rho(v)\)
gives the geometrically integral biquadratic cover with
discriminants \(D=z^2-4\rho m,\ D'=(z-d)^2-4\rho m\).
The two branch sets are distinct, since their root sums
are \(0\) and \(2d\); they can share just one point. Its
normalization has bounded genus, and the singular/removed
points number \(O(1)\). For \(\rho\ne\pm1\), a simple zero
of the pulled-back product of the two weight quartics can
be seen directly: their four geometric roots \(\pm r,\pm r'\)
have \(rr'=\pm m\); different roots have the same
\(f_\rho\)-value only when their product is \(\rho m\).
No cross pair can coincide, and at most one opposite
pair can collapse, at image 0. Thus there are four
distinct images, or the three images \(\{0,u,-u\}\).
In the first case choose an image outside the two branch
values of the second cover. At least one of its two
second preimages is not a quartic root. In the second
case also avoid \(z=d\), the only shifted image with two
quartic-root preimages. If the other two images were precisely
the two second branch values, their sum would be both
\(-d\) and \(2d\), impossible for \(p>3\). At the selected
point the projection to \(v\) is unramified (the second
cover is unramified) and the first quartic has a simple
zero while the second does not. This proves a nonsquare
rational weight on the joined curve.

For \(\rho=\pm1\) the weight square class comes from the base
as \(C(z)C(z-d)\), where \(C=z^2+4A\) or \(z^2+4B\),
respectively. Exactly the four base squareclasses \(1,D,D',DD'\)
are killed by the biquadratic extension. The shifted root-set
argument of §3 excludes all four, since each within-side
product is simple. For \(\rho=0\) there is the single
translation \(v'=v-\Delta_1\), whose weight quartic and
shifted copy have different root sums. Vertical lines
follow by \(v\mapsto m/v\). Standard hybrid Weil on a
bounded-degree curve now bounds every centered raw line sum
by \(O(\sqrt p)\): its nontrivial quadratic Kummer factor
cannot be canceled by a \(p\)-torsion Artin–Schreier factor.
This proves the normalized assertion.

One may therefore delete any \(J=o(\sqrt p)\) affine lines
**chosen separately for each word**, including all previous
axes, with centered coefficient
\(2+O(Jp^{-1/2}+J^2/p)=2+o(1)\).
The intersection error uses \(|K|\ll p\) and at most one
point per nonparallel pair. The corresponding normalized
source is \((2+o(1))W/p\). This is not just norm-based
concentration: if \(N_w=\#\{v:w(v)\ne0\}=p+O(1)\),
then exactly
\[
     \|K\|_{L^2(\mathbb F_p^2,\mathrm{prob})}^2
                 =2N_w(N_w-1)-N_w=2p^2+O(p).
\]
Indeed its nonzero-displacement coefficients come from
the involution \((v,v')\leftrightarrow(-v',-v)\).
There are \(N_w\) fixed pairs \(v'=-v\); all other
ordered pairs have exactly one distinct mate with the
same sign. The selected coefficient 2 is not a large
fraction of the norm. Consequently affine avoidance alone
still cannot give the global receiver.

## 4. Native primitive lift: simple-lag cancellation, double-lag spike

This is an obstruction and an exact comparison, not a transfer
to a global estimate. Let \(q=p^j,\ j\ge2\), keep \(A,B,m\)
as literal rational/unit data reduced at the required depth,
and let \(w(v)\) still depend only on \(v\bmod p\).
In the retuned square use **primitive \(\xi,\eta\)**
independently. The unnormalized double sum is then
\[
 \sum_{v,v'\in(\mathbb Z/q)^\times}w(v)w(v')\,
           c_q(v-v'-\Delta_1)c_q(m/v-m/v'-\Delta_2).              \tag{6}
\]
At the two-pair lag in §3, reduction to depth \(j-1\) leaves
the two simple solutions, and each still has exactly one
compatible top lift. Equivalently the two residual forms
have invertible Jacobian on either solution, so their two
top digits range independently. Thus (6) vanishes **exactly**.
The positive ordinary-prime off-moving coefficient cannot be
claimed at larger primitive conductors by copying it.

For the double lag \((2v_*,2m/v_*)\), with \(w(v_*)=1\),
the reduced solutions are \((v-v_*)^2=0\) and the weight
on every solution is one. Let \(N_j=p^{\lfloor j/2\rfloor}\).
The two one-form top lifts each have \(p\) choices
per base solution, and all \(p^2\) top pairs appear in
the bottom/constant expansion; the simultaneous zero
has \(N_j\) choices across all bases. Since
\(c_q(z)=p^{j-1}(p\mathbf1_{q\mid z}-1)\) when
\(p^{j-1}\mid z\), and zero otherwise, (6) is
\(q^2(N_j-N_{j-1})\).
Accordingly, (6) divided by \(q^2\) is \(N_j-N_{j-1}\);
divided by \(\varphi(q)^2\) it is the displayed
\(p^2(N_j-N_{j-1})/(p-1)^2\).
The spike is nonzero at even \(j\) and zero at odd \(j\).
This double-lag spike is a local tangent phenomenon.
It must not be interpreted as the ordinary-prime
off-moving signal or as an uncompensated actual shift.


## 5. Exact incomplete native response and a true anti-menu estimate

Now take even depth \(q=p^{2e}\) at an **ordinary** \(p\)
with \(m\) a unit, both \(\xi,\eta\) primitive, and write
\(\eta=\lambda\xi\). If \(\lambda m\) is not a square,
the trace is zero. Otherwise let \(r^2=\lambda m\bmod q\).
Splitting \(v\) by its first \(e\) digits gives the exact
stationary formula
\[
 |S_q(\xi,\lambda\xi)|^2
       =q\,w(r)^2\big(2+e_q(4\xi r)+e_q(-4\xi r)\big).
\]
Indeed the only surviving classes modulo \(p^e\) are the
two critical roots, each contributing \(p^e w(r)e_q(\pm2\xi r)\).
Here \(w\) still depends only on \(v\bmod p\). On a simple
nonzero branch \(4r-\Delta_1-\lambda\Delta_2=0\bmod p\)
with \(w(r)\ne0\), lift \(r\) to depth \(2e-1\) and consider
the \(p\) top lifts. Their slopes are distinct, and the
retuned radial sum for a mask \(0\le M(\lambda)\le1\) is exactly
\[
  q\,p^{2e-1}
     \left[pM(\lambda_*)-\sum_{\lambda\text{ in the top fibre}}
                                        M(\lambda)\right],      \tag{7}
\]
where \(\lambda_*\) is the unique exact Hensel slope. The
other two harmonics vanish already modulo \(p\).
Formula (7) follows directly from the prime-power
Ramanujan sum. Thus a half-fiber selected **with**
knowledge of \(\lambda_*\) retains a positive signal;
a mask chosen **before** the lift gets only its real
discrepancy against that fiber's density. The complete
fiber contributes exactly zero. This is consistent
with the independent primitive cancellation in §4.

The possible exact positive slopes cannot live in a uniformly
short ordinary menu either. Consider the true signed
cross pairs
\[
 v_1\in\{\pm 2h,\pm2k\},\qquad
 v_0\in\{\pm(k^2-h^2)/s,\ \pm m s/(k^2-h^2)\},
\]
retaining only nondegenerate lags, and define
\[
      P_w(L)=(\Delta_1+L\Delta_2)^2-16Lm .                       \tag{8}
\]
Every nonself stationary root reduces to a root of (8) at \(p\);
each word has only a bounded number of these short polynomials
of bounded rational height and degree. For any fixed complex
\(L\ne0\) and fixed two adjacent actual roots \(a,b\), regard
\(k=a-b,\ s=a+b-h\) and (8) as a rational function of \(h\).
At \(h=k\), \(s=2b\ne0\) and \(m\ne0\).
The map \(J_L(v)=v+Lm/v\) is regular at the first reading.
The second reading has a simple zero or pole and so
\(J_L(v_0)\) has a simple pole. The squared difference
in (8) has a genuine double pole and cannot vanish identically.
Thus a fixed complex root \(L\) occurs for at most
\(O(N_1N_2)\) true words, where \(N_i\) are the actual two
stock sizes. A zero complex root is absent since a retained
cross pair has \(\Delta_1\ne0\).

For two words without a common complex root of their two
polynomials, the resultant after clearing denominators
is a nonzero integer of height \(T^{O(1)}\). A common
admissible residue slope forces the ordinary prime to divide
that integer, at only \(O_c(1)\) primes in a bank \(p\asymp T^c\).
Complex-sharing pairs cost \(O(WN_1N_2)\) in weighted
collision mass (each word has \(O(1)\) complex roots and
weights are at most 1). With \(W_p(\lambda)\) the aggregate
actual weight with admissible slope \(\lambda\bmod p\), a
typical bank prime satisfies
\[
       \sum_\lambda W_p(\lambda)^2
          \ll T^{o(1)}(W N_1N_2+W^2/p).
\]
Hence **even a menu chosen after seeing that prime**
of size \(J\) hits at most a fraction
\(T^{o(1)}\sqrt{J(N_1N_2/W+1/p)}\) of the whole weight.
This holds simultaneously for all higher depths over that
prime since reduction of (8) is necessary at every depth.
It is a global arithmetic dispersion statement for these
particular native stationary addresses, not an assertion
that source weight lands in any short prechosen mask.
At even depth, rescaling the selected branch by its own
\(r\) makes its radial spectrum universal; merely using
its norm therefore cannot replace a common mask receiver.


## 5a. Live stationary slopes cannot be compressed even to \(p^{1-o(1)}\)

There is a positive simple off-axis branch for nearly all
retained words at a typical ordinary prime \(p\equiv3\bmod4\).
Here and below “nearly all” is weighted after deleting the true
product-diagonal scale. Discard first \(|hk|\) a square.
For a fixed actual \(b,c\), the nonzero difference \(h-k=b-c\)
is fixed. Equality of the unsigned squareclasses of \(h,k\)
forces their common squarefree factor to divide \(b-c\);
then factor a difference of squares, or count representations
as a sum of two squares. This costs only \(T^{o(1)}\)
completions per \((b,c)\).

Let \(a_*=2h\), \(b_*=(k^2-h^2)/s\) (not the labels of
actual roots). Put \(R=\chi(m)m\), the unique square in
\(\{m,-m\}\) modulo \(p\), and fix \(r_0^2=R\).
Choose a sign on \(b_*\) so that the four units
\(a_*,R/a_*,b_*,R/b_*\) have the same Legendre sign; this is
possible because \(\chi(-1)=-1\). All are weight \(+1\);
these are among the fixed eight signed literal readings in
(8). For every cross pair \(v_1,v_0\) of these two reciprocal
classes, the polynomial
\(4r-\Delta_1-\Delta_2r^2/m\) has discriminant
\(4(v_1+v_0)^2/(v_1v_0)\), nonzero and square. Its two
roots are nonzero, distinct and not opposite; their squares
give two distinct slopes. The signed radial phase vanishes
on neither moving self-line since \(\Delta_1+\lambda\Delta_2=4r\ne0\).

An old slope \(\lambda=\pm1\) is possible only at \(r^2=R\),
and this happens for one of these cross pairs exactly when
\[
       (a_*+R/a_*)-(b_*+R/b_*)=\pm4r_0 .
\]
The criterion is invariant when exchanging either reciprocal.
If it does not hold, both branches are off the old slopes;
their square product is \((v_1v_0)^2\ne m^2\), so not both
can be the two roots in \(r^2\) of \(r^4+2(A+B)r^2+m^2\).
If it does hold, the four nonold squared branches are
\[
 (a_*b_*)^2/R,\quad R(a_*/b_*)^2,\quad
 R(b_*/a_*)^2,\quad R^3/(a_*b_*)^2 .
\]
These are distinct at a typical prime. The only literal
equalities would require \(a_*^2=|m|\), \(b_*^2=|m|\),
\(a_*=\pm b_*\) or \(a_*b_*=\pm m\).
The first would give \(h=\pm k\), the second was paid by
\(|hk|\) not a square (up to the square factor 4), and
the other two are the already paid tangent degeneracies.
All remaining modular equalities cost \(O_c(1)\) ordinary
primes per word. At most two of these four nonold branches
have zero weight. Thus at least one suitable slope
lifts with strong exact signal (7). This proof did not
force a single shared choice of the branch or the top digit.

The collision estimate can be strengthened from
\(W N_1N_2+W^2/p\) to \(T^{o(1)}(W+W^2/p)\) on the
remaining macroscopic private stock. First remove every
word for which a retained (8) has a **rational** root.
Its discriminant is
\(64 m^2(v_1+v_0)^2/(v_1v_0)\), so this happens precisely
when \(v_1v_0\) is a rational square. For the finite list
of signed reciprocal witness choices this is one of
\[
      [s(k^2-h^2)]=[\pm2h]\quad\text{or}\quad[\pm2k]
      \qquad\text{in }\mathbb Q^\times/\mathbb Q^{\times 2}.
\]
In the first case fix actual \(a,c\), hence \(h=a-c\).
Then \(k=a+c-s\) and
\(k^2-h^2=(s-2a)(s-2c)\).
Outside the primes dividing \(2ach\), the three linear
factors \(s,s-2a,s-2c\) have pairwise disjoint support
and their product has even valuation. Thus the individual
signed squareclasses of \(s\) and \(s-2a\) have only
\(T^{o(1)}\) possibilities, all supported on the primes
dividing \(2ach\). For each two such classes the difference
of their square multiples is \(2a\ne0\), a bounded-height
quadratic norm equation with \(T^{o(1)}\) solutions
uniformly in the classes. In detail, multiplying by one
class converts it to \(x^2-Dy^2=N\) with both \(|D|,|N|\le
T^{O(1)}\), \(N\ne0\). Factor if \(D\) is square.
Otherwise count principal ideals of norm \(|N|\) in the
maximal quadratic order, at most \(\tau(|N|)\); each ideal
allows \(O(\log T)\) real unit translates within the
two embedding-height bounds, or at most six imaginary
units. A nontrivial real quadratic unit has absolute
logarithm uniformly bounded away from zero, by its integral
trace and norm \(\pm1\). The determined \(s\) fixes \(b,d\).
The second squareclass condition is the same argument
after swapping \(h,k\), fixing actual \(a,b\).
Total rational-shape cost: \(T^{o(1)}N_1N_2\) words.

After this deletion, any two (8) sharing a genuine
complex root share a **quadratic-irrational** root.
The monic quadratics must coincide. Their coefficients fix
\((\Delta_1/\Delta_2)^2\) and
\(2\Delta_1/\Delta_2-16m/\Delta_2^2\).
Thus they fix \(\Delta_1/\Delta_2\) and
\(\Delta_1^2/m\) up to \(O(1)\) choices.
Since \(v_1v_0/m=-\Delta_1/\Delta_2\), the two numbers
\(v_1^2/m,v_0^2/m\) are determined up to order and the
same bounded choices. The first fixes \(h/k\) up to a
bounded set (it is \(h/k\) or \(k/h\)), while the second
then fixes \(s/h\) up to a bounded set. Thus the shared
algebraic root fixes the entire real word up to scale
and boundedly many shapes. One rational shape has exactly
one primitive positive tuple, and \(T^{o(1)}\) actual
tuples in the private stock where even the cross-color
gcd is subpower. For a nonprimitive collection with no
such gcd control use the weaker general bound of §5.

Finally, across any fixed number of independent ordinary
prime banks \(p_i\asymp P_i\), the shared address of
two words not sharing a complex root forces **each**
\(p_i\) to divide one of the finitely many nonzero true
resultants, even if the branch choice differs by \(i\).
Divisor averaging gives for a typical distinct-prime
tuple
\[
 \sum_{\boldsymbol\lambda}W_{\mathbf p}(\boldsymbol\lambda)^2
      \ll T^{o(1)}\left(W+\frac{W^2}{\prod_iP_i}\right).
\]
The bound includes all constant-menu variants at each
prime, so it is simultaneous for choices made **after**
seeing the tuple. It holds at all later depths by
reduction. When \(W\gg p\) at one prime, every sublinear
power menu misses most of the weight. When the product
exceeds \(W\), the joint address collision is near-diagonal.
This is a proved anti-compression of the exact available
native signals. It is not a lower on a single shared
mask, and no near-diagonal result for the original real
gap weights is inferred.


## 6. One live primitive frequency carries a true uncompensated shift

Do not complete both primitive frequencies. Now \(u\) is
a **genuine private squarefree divisor of the actual root \(a\)**,
coprime to the other three actual roots and odd; it may be
long. At every \(p\mid u\) the numbers \(h=-c,\ k=-b,\
s=d\) modulo \(p\) are units, hence so is \(m=4hk\).
Let \(Q=u^2\). Use the earlier local weight \(w_p(v)\)
modulo \(p\) and their CRT product \(w(v)\).
For both \(x_1=2k+uD_1,\ x_2=2h+uD_2\) the weight is one,
since their reductions are the true square anchors.
For a primitive \(\beta\bmod Q\), completing **only**
\(\alpha\) gives the exact identity
\[
 \sum_{\alpha\in(\mathbb Z/Q)^\times} S_Q(\alpha,\beta)
        e_Q(-\alpha x_i)
       =Q\,e_Q(\beta m/x_i).                                    \tag{9}
\]
Here \(S_Q=\sum_{v\text{ unit}}w(v)e_Q(\alpha v+\beta m/v)\).
Locally the primitive Ramanujan term is
\(p^2\mathbf1_{v=x_i\bmod p^2}
 -p\mathbf1_{v=x_i\bmod p}\).
The latter sum over the free top digit vanishes: the weight
is constant and the additive inverse derivative is a unit.
The former contributes \(p^2 e_{p^2}(\beta m/x_i)\).
The same argument includes any unit CRT phase factors, so
(9) follows on the actual native product. No primitive
completion was silently substituted for an unweighted digit.

For \(x_1\) keep the **old, unshifted** second retune \(2h\);
for \(x_2\) keep \(2k\). The surviving responses, normalized
by \(Q\), are
\[
 e_u(-\beta (h/k)D_1),\qquad e_u(-\beta (k/h)D_2).                \tag{10}
\]
These are true noncompensated phases: the second retune
does not move to the new inverse. Completing all primitive
\(\beta\) generally loses the positive signal. Keeping instead
\(|[\beta h/k]_u|\le u/(10B)\), \(B\ge |D_1|\), retains
\(\gg\varphi(u)/B\) base residues for a polynomial \(u\)
and subpower \(B\), all with real part bounded below.
Indeed inclusion–exclusion in the interval costs at most
\(2^{\omega(u)}\), with main term proportional to \(\varphi(u)/B\).
All upper \(\beta\)-digits stay free. The mask uses the old word
and a height bound, not \(D_1\) itself.

The two separate true replacements can also be tested
against the **same** live frequency. Let \(r=h/k\bmod u\).
Use the product of two discrete tent windows centered at
zero on \(\beta r,\beta/r\), of width proportional to \(u/B\).
The tent has nonnegative Fourier coefficients and mean
\(\asymp1/B\), so the full product window has mass
\(\gg u/B^2\) from the zero Fourier terms. It is not valid
to presume this many *primitive* residues in the rank-two
intersection. Instead discard \( (\beta,u)>G\) with
\(G\gg B^2\tau(u)\): their total number is
\(\le u\tau(u)/G\). Pigeonhole one remaining exact gcd
\(d\le G\); divide it out, passing to the true native
\(U=u/d\). Since \(u\) is squarefree, \(d\) is a unit modulo
\(U\), \(\beta'=\beta/d\) is primitive there, and the old
endpoint shifts are now \(U dD_i\). Use the native frequency
\(\beta_{\rm eff}=d^{-1}\beta'\bmod U^2\);
the product of (10) becomes
\[
                 e_U(-\beta'(rD_1+r^{-1}D_2)).
\]
This preserves the actual phases with a subpower loss when
\(B=T^{o(1)}\). The mask is independent of the two separate
new replacements. These are two copies of the same old
word with separate actual replacements, not two independent
edits of the same slot in a single equality.


There is also a **common actual short numerator** without
any density claim. Simultaneous Dirichlet approximation for
the two points \(r/u,r^{-1}/u\) gives an integer
\(1\le\beta\ll B^2\) with both circular distances at most
\(1/(20B)\): use the difference of two of the first
\(O(B^2)\) multiples in the same \(O(B)\)-by-\(O(B)\)
box. Pigeonhole this \(\beta\) and \(d=(\beta,u)\) across
the whole actual stock at subpower cost. The reduced
native frequency \(\beta_{\rm eff}\) is now the **same
rational numerator** \(\beta/d^2\) modulo each \(U^2\).
This keeps the true short reciprocal inequalities, and
their cutoffs are independent of the two replacements.
It is not a no-wrap relation: at subpower \(B\), the
product of the two least residues can be \(u^2/B^2\),
and can wrap \(\asymp u/B^2\) times.

For example if a genuine private single-prime swap is
available, \(a=u C d_0\) and \(a'=u C d_1\) give the
actual \(D=C(d_1-d_0)\). Keeping nearly all of the
private factors of \(a\) makes \(u\) long and \(C\) subpower.
The identities above do not assume that every restricted
root stock admits two such replacements within exactly the
same required height/palette window. Nor do they transfer
the resulting response to the older weak three-root
projection: the new linear chirp has a live inverse phase,
and its short frequency window is still adapted to the
old ratio \(h/k\). A lower surviving a **shared** early
frequency restriction, or a receiver that can consume
this word-dependent short band without rescaling away
the true ratio, remains unproved.

## Remaining falsifiable step

(5) is a signed supplier on genuine words after both fixed
axes and its actual annihilating line are removed. Its
retuning and exclusion are word-dependent, and the generic
Weil bound is still above the resulting weighted receiver
scale. A usable upper must control the retuned overlap on
the same physical weighted words or consume the new
one-frequency native response (9)–(10) without adapting
away its literal ratio or using two independent root stocks. Completing two
independently primitive frequencies annihilates the simple
two-pair signal exactly by §4. A claim that this same
completion works at the next native depth is therefore
directly falsified. No upstream submission is made.
