# Fixed true own-chord flowers from large-q depth-two hexagons

This is a further coupled inverse for the common-depth-two sector of the
[large-\(q\) hexagon alternative](locked-q-row-octagons-or-large-q-hexagons.md),
after the [mixed-cell estimate](depth-two-hexagon-mixed-cell-incidence.md).
It locks the same two **actual** roots at a nonzero score, not merely
a residue or a supplied scalar level. No upper for the resultant
generic four-root fiber is proved here.

## True two-anchor extraction

Use \(M\asymp n^2\), \(P=n^a\), \(Q=n^{1/2+\beta}\) as in the
alternative. Let \(\mathcal H\) be the number of true labelled
six-distinct hexagons in the common-depth-two sector, so that
\[
 \mathcal H\gg M^{-\eta}T/(nP Q^2)
       \gg M^{-\eta} n^{3+\epsilon},\qquad
 \epsilon=\delta-a-2\beta>0.
\]
Use a common sign/injective piece and the \(q\)-light actual
root caps \(M^\eta n/Q\); as usual choose arbitrarily small
losses compared with fixed positive exponent margins.

Fix an ordered own \(p\)-edge role in the cycle. Write its
endpoints \(x\) with positive sign and \(y\) with negative sign.
Group the count by the actual anchors \(e=(p,x,y)\); write
\(H_e\) for their counts. Since \(x-y\ne0\), it determines
\(p\asymp P\) up to a bounded number of divisors. There are
\(O(n^2)\) actual anchors. Real cyclic matching of the
six-root pattern ensures \(x\) and \(y\) belong to two
different \(q^2\)-contact pairs. No information about
the two other own \(p\)-rows is discarded from an actual
tuple, although it may be ignored for upper bounds.

There are two uniform degree estimates at any anchor:
\[
   H_e(q)\ll M^\eta n^2/Q^2,\qquad
   H_e(z)\ll M^\eta n                                    \tag{1}
\]
where \(H_e(q)\) fixes a band prime \(q\), while \(H_e(z)\)
fixes any additional actual root \(z\notin\{x,y\}\) and
**sums** \(q\) over the band. To prove the first, expose
the two actual \(q^2\) mates of \(x,y\) in their light
\(q\)-rows, then complete the third pair's prescribed
nonzero binary difference by divisors. For the second,
split by the actual role of \(z\). If it is a mate of
\(x\) or \(y\), the genuine nonzero gap determines \(q\)
up to boundedly many labels. Choose the other mate in a
light row, then complete by a binary difference. If \(z\)
is in the third contact, then \(x,y,z\) fix one endpoint
of each \(q\)-contact. At each \(q\), choose any one
actual mate in its light \(q\)-row. The last two unknown
roots have a prescribed **binary sum or difference**
of scores, bounded by divisors. An opposite-sign zero
would identify the last two roots by injectivity and is
excluded by six-distinctness; a same-sign zero is excluded
on the common-sign score tail. This costs \(M^\eta n/Q\)
per \(q\). Summing \(O(Q)\) choices proves the second
bound. Both estimates retain actual exact scores and
are not modular completion estimates.

At least half the mass lies at anchors
\(H_e\gg\mathcal H/n^2\gtrsim M^{-\eta} n^{1+\epsilon}\).
This dominates both degrees in (1) by fixed powers.
At any such anchor greedily select any fixed number \(j\)
of true petals with distinct \(q_i\)'s and with the four
nonanchor roots of each petal mutually disjoint across
petals. At each stage the forbidden primes and forbidden
actual nonanchor roots remove at most a constant
times the bounds in (1), hence at most half the options.
Hölder across the \(O(n^2)\) actual anchors shows the
ordered \(j\)-petal count is at least
\[
             \gg_j \mathcal H^{\,j}/n^{2(j-1)}.            \tag{2}
\]
One may also insist each petal's \(q_i\) divides no
nonzero gap among the six roots of any other petal:
select a sufficiently large constant number of distinct
prime petals first, then put an undirected conflict
edge for every foreign divisibility. Every actual petal
has only \(O(1)\) band prime divisors among all of its
nonzero gaps, so the conflict graph has linearly many
edges and a constant-proportion independent set.
The same conclusion applies to nonzero **scalar** gaps
if desired, since they also have fixed polynomial
height. For (2) with this added condition, extract an
ordered \(j\)-subset by a fixed choice from each longer
ordered selection; a given \(j\)-tuple has at most a
constant times \(H_e^{J-j}\) extensions to length \(J\).

## What is now fixed exactly

After removing the common two anchors, each petal
is an actual four-root solution of the same exact nonzero
scalar equation
\[
          f(a)+f(b)-f(c)-f(d)=f(y)-f(x)\ne0.
\]
The true three square contacts can be written
\[
           q^2\mid x-c,\qquad q^2\mid a-y,\qquad
           q^2\mid b-d,
\]
with nonzero true gaps. The two other own matches still
hold at the same \(p\). Thus even one heavy anchor gives
a genuine exact nonzero four-root fiber with
\(\gg M^{-\eta}n^{1+\epsilon}\) marked tuples,
not a high scalar count at a level selected separately
for each \(q\). Division by \(q^2\) keeps the exact
first-digit relation
\[
 f'(x)(x-c)/q^2 +f'(y)(a-y)/q^2
                +f'(d)(b-d)/q^2=0\pmod{q^2}.
\]
The derivative of the third real chord still moves with
the tuple. This relation does not imply zero ordinary
sum or supply a new additive constraint across petals.
For example the direct upper across all \(q\) from
the first estimate in (1) is
\(O(M^\eta n^2/Q)\), not \(O(M^\eta n)\).

## A pointwise one-anchor fixture, not a two-anchor or bulk claim

Even intersecting many exact cubic petals at one
actual root need not, by itself, give zero ordinary
defect or force an additional derivative match. Use the
[fixed-\(5\) family](actual-depth-two-hexagon-fixed-five.md)
with any fixed number of distinct large primes \(q_i\).
Fix \(x=2^{4L+1}\asymp N^2\) with large integer \(L\)
and for each \(q_i\asymp N^{1/2+\beta}\) take
\[
 w_i=q_i^2 R_i\in[x/7746,x/7346],\quad
 w_i\equiv 0\pmod 2,\quad w_i\equiv1\pmod5,\quad q_i\nmid R_i,
 \qquad T_i=(x+654w_i)/4.
\]
The allowed range for \(R_i\) grows as \(N^2/Q^2\),
so these fixed-modulus conditions and the one \(q_i\)
class exclusion are possible. The coefficient condition
\(x\equiv2\bmod5\) gives \(T_i\equiv4w_i\bmod5\),
and \(q_i\nmid x\) gives \(q_i\nmid T_i\).
In the previous family \(X_1=4T_i-654w_i=x\);
the five other roots are distinct nonconstant affine
functions of \(w_i\) for fixed \(x\). Exclude finitely
many values for coincidences with earlier real roots.
One can also make all foreign \(q_j\) units on the
nonzero gaps of each family: two roots with different
original \(T\)-slopes have a nonzero fixed multiple of
\(x\) as the constant part of their affine difference,
so each large foreign prime forbids at most one \(R_i\)
residue. For equal original \(T\)-slopes, the gap is a
nonzero fixed multiple of \(w_i\), which forbids only
\(R_i=0\) modulo that foreign prime. A fixed number
of such exclusions does not fill the growing interval.
The [integer regression](../experiments/depth_two_hexagon_fixed_root_flower_checks.py)
checks three true petals with just that common root and
all foreign ordinary gaps units.

Every petal in this fixture has ordinary defect
\(-390w_i\ne0\) and exact derivative-separated \(q_i\)
depth two. The own prime is fixed at \(5\) with a
repeated own row, and the own mate of \(x\) is **not**
fixed across petals. It does not refute any two-anchor
upper, any growing-\(p\) assertion, or the claimed
bulk sixth/eighth-moment estimates.

## Adaptive menus of true hidden ordinary and square defects

Work in integral depressed coordinates \(f(z)=z^3+kz\) and on the
same actual sign/injective piece. In the preceding four-root fiber put
\[
 H=a+b-c-d,\qquad K=a^2+b^2-c^2-d^2,\qquad d_0=f(y)-f(x).
\]
The true contact equalities give
\[
      H\equiv y-x,\qquad K\equiv y^2-x^2\pmod{q^2}.
\]
At a fixed anchor we may omit the \(O(1)\) band primes
dividing the nonzero product \((y-x)(y^2-x^2)d_0\);
by (1) this removes a negligible count. In particular
\(H,K,d_0\) may all be taken \(q\)-units. This is a
per-anchor omission, not a uniform choice of primes.
If the **whole** six-root ordinary defect \(H+x-y\)
is zero, there are \(O(M^\eta n^3)\) genuine marked
tuples globally: expose a positive triple and use
its exact ordinary sum and cubic score to complete
the negative triple by the pair-sum product divisor
bound. Reattach each true prime from a nonzero gap.
One may therefore remove this sector at the forced
scale. Each retained nonzero whole ordinary defect
has at most one actual \(q\) in the band with
\(q^2\) dividing it, since distinct such squares
have product greater than \(3M\) for large \(n\).

Fixing \(H\) at a given anchor and \(q\) allows
\(O(M^\eta n/Q)\) true four-root lifts: first choose
\(c\) in its actual light \(q\)-row of \(x\), then the
remaining triple \((a,b,-d)\) has determined ordinary
sum and cubic score. Its pair-sum product is nonzero
on the same sign piece with four distinct actual
roots, and factors into three divisor-sized choices.
Thus \(J\) supplied exact \(H\)-values per \(q\)
cost \(O(M^\eta nJ)\) per anchor when all \(q\)'s
are summed. The same applies to a window of length
\(O(JQ^2)\) or \(J\) windows of length \(O(Q^2)\)
in this true ordinary coordinate, by its congruence.

The square coordinate has the same divisor property,
even though it is a different projection. Here is a
signed triple identity also useful beyond this case.
For actual integer coordinates \(u,v,w\) with \(w\)
distinct from both \(u\) and \(v\), write
\[
 S=u+v-w,\quad K_0=u^2+v^2-w^2,\quad
 L=f(u)+f(v)-f(w).
\]
Then
\[
             3(K_0-S^2)(u+v)=2(L-kS-S^3).             \tag{3}
\]
Indeed \(uv=Sw+(S^2-K_0)/2\) and
\(u^3+v^3=(u+v)^3-3uv(u+v)\).
If \(K_0=S^2\) the formulas already imply
\(\{u,v\}=\{w,S\}\), contrary to distinctness.
Otherwise \(K_0-S^2\) divides
\(4[L^2-K_0(K_0+k)^2]\) by multiplying the
linear reduction \(L-(K_0+k)S\) by its conjugate.
If this invariant is nonzero, there are divisor-many
values of \(S\), and for each, (3) fixes \(u+v\),
hence \(w\) and the quadratic with roots \(u,v\).

If the invariant is zero and \(K_0+k\ne0\),
then \(K_0=t^2,L=t(t^2+k)\) for some signed integer \(t\):
the ratio \(L/(K_0+k)\) is a rational square root of
an integer and is therefore integral. Both \(S=\pm t\)
are already excluded by \(K_0-S^2\ne0\). Cancelling
\(t-S\) in (3) gives
\(3(t+S)(u+v)=2(t^2+tS+S^2+k)\), so \(t+S\) divides
\(2(t^2+k)\ne0\) and again \(S\) is divisor-bounded.
Finally \(K_0+k=0\) forces \(L=0\) in this exceptional
case. Equation (3) implies \(u+v=-2w\), whence
\(K_0=w^2+(u-v)^2/2\), a fixed positive-definite
binary form. Its nonzero targets have divisor-many
representations; a zero target would repeat all roots.
Thus fixed \((K_0,L)\) has only \(O(M^\eta)\)
true triple lifts, without even requiring a common
sign for the coordinates in this identity.

Consequently \(J\) values or \(J\) width-\(O(Q^2)\)
windows for \(K\) cost \(O(M^\eta nJ)\) per anchor too:
choose \(c\) and apply (3) to \(a,b,d\). More generally
take a supplied actual integer projection \(G=B K+A H\)
with \((A,B)\ne(0,0)\) of bounded polynomial height
and allowed to vary after the actual anchor and \(q\).
If \(B\ne0\), set \(Z=2Bz+A\). On the four roots
the signed square sum in \(Z\) is \(4BG\). Also
\[
 (2B)^3 f(z)=Z^3-3AZ^2+(3A^2+4kB^2)Z
                                -A^3-4kAB^2 .
\]
The constant cancels, and the fixed square sum lets
one replace the known score by the depressed
\(Z^3+(3A^2+4kB^2)Z\) score. Then use (3).
The \(B=0\) case is the ordinary bound. The actual
integer \(G\) lies in one congruence mod \(q^2\),
so the same menu/window statement is valid in its
integer scale. All heights after rescaling remain
polynomial; the divisor loss is uniform by first
choosing a sufficiently small divisor exponent.

In particular a heavy anchor with
\(H_e\gtrsim M^{-\eta} n^{1+\epsilon}\) cannot be
covered by \(n^{\epsilon-\xi}\) such width-\(Q^2\)
windows per \(q\) in either true coordinate, or in
any such supplied integer projection. This does not
assert an upper or a forced relation on the maximum
possible number of genuinely different windows.

## Any supplied bounded-degree curve in the hidden plane

A stronger exact cut is available for curves rather than
thin strips. At each actual anchor and \(q\), supply a
nonzero bounded-degree real polynomial \(F(H,K)\).
The number of true four-root lifts satisfying \(F=0\)
is \(O_{D,\eta}(M^\eta n/Q)\) at that \(q\), and
\(O_{D,\eta}(M^\eta n)\) per anchor after summing \(q\).
Thus \(n^{\epsilon-\xi}\) such adaptive curves cannot
cover a heavy anchor. The polynomial does not need to
be supplied uniformly in the anchor or in \(q\), but
cannot depend on the subsequently exposed true mate \(c\).

Here is the proof. In (3) for \(u=a,v=b,w=d\),
\(S=H+c\), \(K_0=K+c^2\), and \(L=d_0+f(c)\).
Set
\[
 R=K-H^2-2cH,\qquad
 V_c(H)=d_0-H(H^2+3cH+3c^2+k).
\]
On genuine distinct roots,
\[
                      R\ne0,\quad 3R(a+b)=2V_c(H).
                      \tag{4}
\]
There is one candidate exceptional curve,
\[
                W(H,K)=H^4+3K^2+4kH^2-4d_0H=0.
\]
It has **no** actual four-distinct points in this fixed
score fiber. If \(H=0\) it forces \(K=0\), hence \(R=0\),
already excluded. Otherwise let
\(t=(K/H-H)/2,\ r=t+H\). The virtual identities
\(f(r)-f(t)=d_0\) and \(R=2H(t-c)\) give
\[
 V_c(H)=f(t+H)-f(t)-[f(c+H)-f(c)]
          =3H(t-c)(t+c+H).
\]
Thus (4) forces \(a+b=r+c\) and then \(d=t\).
The true square relation gives \(a^2+b^2=r^2+c^2\),
so one of \(a,b\) equals \(c\), a contradiction.
Also \(W\) is irreducible over \(\mathbb C\):
as a quadratic in \(K\), its constant term has a
simple root at \(H=0\), since \(d_0\ne0\), so the
corresponding rational function cannot be a square.

Remove all \(W\) factors before working with \(F\).
If \(F\) is initially real, the vanishing equations
on its attained integer points are a bounded-size
dimension matrix (one row per point, finitely many
monomial columns) with integer entries of polynomial
height. A rational nullspace basis of polynomial
height comes from choosing independent rows and
solving by minors. The space of polynomials divisible
by the rational \(W\) is a rational linear subspace
in that degree. Since the given real polynomial after
stripping factors is outside it, some basis vector
is outside it. Replace \(F\) by that rational vector
and clear denominators. This preserves all relevant
actual points without introducing a \(W\) factor.
If the prescribed curve consisted only of \(W\),
the count was already zero.

Now expose \(c\) in its actual \(q^2\) cell of \(x\).
The nonzero integer \(R\) divides both \(2V_c(H)\)
and \(F(H,H^2+2cH)\), the latter by reduction from
the true \(F(H,K)=0\). For all but \(O_D(1)\) values
of \(c\) these two univariate polynomials have no
common complex root. Indeed any common root has
\(H\ne0\) since \(V_c(0)=d_0\ne0\); put
\(K=H^2+2cH\). Then
\(W(H,K)=-4H V_c(H)=0\). The pair \((H,K)\)
lies in a finite bounded-degree intersection of
\(F\) and \(W\) by Bézout, and determines \(c\)
uniquely. This also handles an identically zero
specialization of \(F(H,H^2+2cH)\), since \(V_c\)
is a nonconstant cubic with no zero at \(H=0\).

For each nonexceptional \(c\) the nonzero integer
resultant has polynomial height and is divisible
by \(R\). There are divisor-many candidates \(R\).
For each, \(F(H,H^2+2cH+R)\) fixes \(H\) up to
\(O_D(1)\) choices unless this polynomial vanishes
identically, i.e. \(K-H^2-2cH-R\) is a factor of
\(F\). This can occur only for another \(O_D(1)\)
fixed values of \(c\), even across all possible \(R\).
For every remaining \(c\), fixed \(H,R\) fix \(K\)
and (4) then fixes \(a+b\), \(d\), and the quadratic
with roots \(a,b\). Summing \(O(M^\eta n/Q)\)
actual choices of \(c\) gives the claimed budget.
For each of the boundedly many exceptional \(c\)
choose its partner-side actual \(a\) in the light
\(q\)-row of \(y\) and complete the exact nonzero
binary difference of \(b,d\) by divisors; this also
costs \(O(M^\eta n/Q)\). Thus all exceptions are
included in the same genuine actual-root budget.
No argument here shows that any bounded number of
curves contains the generic hidden defect pairs.
