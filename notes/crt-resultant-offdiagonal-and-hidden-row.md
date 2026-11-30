# A true prime-labelled resultant off-diagonal and its hidden-row defect cuts

Write \(n=|A|\asymp\sqrt M\). Suppose \(A\) has pure-cube eighth moment at
least \(n^{6-\delta}\). Use the [partial-transpose inverse](crt-partial-transpose-octagons.md)
with \(p\asymp n^a,\ q\asymp n^b,\ r\asymp n^c\) and \(s=a+b+c\).
All exponents are fixed and positive, \(a>b+c,\ s<1\), and
\(\delta>0\) is sufficiently small. In that inverse the actual edges
\[
 x_i:(a_i,b_i,c_{i+1}),\qquad y_i:(a_i,b_{i+1},c_i),\qquad i\bmod4
\]
have eight distinct roots, \(\sum_i(x_i^3-y_i^3)=0\), and four distinct
\(a_i\bmod p\). Opposite repeats in the \(b\) or \(c\) coordinates are
allowed. Let \(S=qr\) and \(R=pS\).

## 1. A genuine pair of fixed-level four-root resultants

Orient the two actual four-root blocks as
\[
 B=(x_0,x_2;y_1,y_3),\qquad B'=(y_0,y_2;x_1,x_3).
\]
They have the same exact cubic score \(t\). Each block has exact
ordinary defect and signed square defect divisible by \(S\). Its
resultant \(\mathscr R(B)\), the product of its four actual cross-side
differences, is nonzero and divisible by \(S^2\). For example for
\(B\), the pairs \((x_0,y_3),(x_2,y_1)\) agree modulo \(q\), whereas
\((x_0,y_1),(x_2,y_3)\) agree modulo \(r\). Modulo \(p\) the blocks
have identical ordered side residues, and so their first and second
moments and their resultants are congruent. Since the four \(a_i\)
are distinct, \(p\) divides neither resultant. These are CRT
statements about the **same** two actual blocks, not independent
modular completions.

The exact zero \(t\) can be discarded when \(2-a-3(b+c)>0\), in
particular for high \(a<1\) and small \(b,c\). Fix one positive and
one negative actual root in \(B\) in at most \(n^2\) ways. Their
score difference is nonzero, so the remaining opposite pair has
divisor-many lifts. The complete first block fixes all four
\(p\)-rows of the second. Choose two opposite signs there with
\(D_p^2\) choices, then again a nonzero binary difference determines
the other two up to divisors. This costs
\(O_\eta(M^\eta n^2D_p^2)\) per prime triple, smaller than
\(n^{6-3s-14\delta}\) in the displayed range, with a small
margin left for all losses.

There is a stronger nonzero **off-diagonal** conclusion by summing
over the dominant primes \(p\) before cutting. For each fixed
\((q,r)\), first retain the root classes modulo \(S\) of size at most
\(D_S\ll n^{1-b-c+4\delta}\); the remaining labels do not depend
on \(p\) in this trimming step. This trim can be added to the
partial-transpose proof by the ordinary alias average, with
\(O(n^{1-3\delta})\) deleted roots for most \(q,r\), so it still
has \(\gg n^{6-3s-14\delta}\) extracted tuples for most compatible
triples. The later pair or triple-specific deletions only shrink
the sets for the upper counts here.

Choose the four \(q,r\) vertex labels of a first block (two per
prime). The four cells are then fixed; the first block count is
\[
 O(S^2D_S^4)=O(n^{4-2(b+c)+16\delta}).
\]
Allow each actual first block to give a list of at most \(J\)
integer resultants for its partner, depending arbitrarily on
\(B,q,r\) but chosen **independently of \(p\)**. Fixed \(t,R'\ne0\)
has \(O_\eta(M^\eta)\) actual partners, by
[fixed resultant shapes](fixed-resultant-shapes.md).
Given both actual blocks, the finite number of compatible prime
labels \(p\asymp n^a\) follows by divisibility of any one nonzero
corresponding endpoint difference. **There is no extra factor
\(P\)** in this upper. This is the point of summing first over \(p\).

The upper for all listed partners at fixed \(q,r\) is therefore
\(O_\eta(M^\eta J n^{4-2(b+c)+16\delta})\). Comparing over good triples
with the extracted \(n^{6-2a-3(b+c)-14\delta}\) per average \(q,r\)
(up to prime logarithms) leaves a margin \(2-2a-b-c\).
In particular, for
\[
 J\le n^{2-2a-b-c-\rho},\qquad \rho>30\delta+2\eta,
\]
this class is negligible after summing over all \(p,q,r\).
It includes equal resultants, and also
\(\min(|\mathscr R|,|\mathscr R'|)/\gcd(|\mathscr R|,|\mathscr R'|)\)
at most \(J\), using the signed divisor list for the smaller factor
and interchanging the two actual blocks if necessary (absorb a
further divisor exponent by choosing \(\eta\) smaller).
Thus even with \(a>5/6\), one can force **distinct realized
resultants with both reduced cofactors large**, while retaining
the exact scalar score and both independent small primes. This
does not bound all the remaining off-diagonal pairs. Allowing the
list to depend on \(p\) would invalidate this particular saving.

## 2. Hide one \(p\)-row and solve three root slots from two lift labels

Now also assume \(5/6<a<1\) and \(a+b+2c<1\), and trim to injection
modulo \(p^2\) and \(p\)-units using the
[prime-square bound](prime-power-injective-root-lifts.md).
Allow a list of \(J\) values for the **pair**
\[
 (H,Q)\pmod{p^2},\qquad
 H=\sum_i(x_i-y_i),\quad Q=\sum_i(x_i^2-y_i^2),
\]
chosen after five actual anchors and the three primes. The
five positions exposed are every slot except \(x_i,y_i,y_{i-1}\)
for some fixed \(i\) (all indices cyclic). Thus one entire
\(p\)-row is unexposed, and the \(q\)-pair \((x_i,y_{i-1})\)
is likewise unexposed. The actual mate \(z_0=x_{i-1}\) of
\(z=y_{i-1}\) is known. Let their common \(p\) residue be \(\sigma\)
and the unexposed row be \(\lambda\ne \sigma\). The two unknown
translated stride variables are
\[
 u=(x_i-y_i)/p,\qquad v=(z_0-z)/p .
\]
In particular \(u\not\equiv0\pmod p\), by true \(p^2\)-injection.

After subtracting the contributions of the other four actual
participants, the unknown portions of the first, second and cubic
defects are those of \((x_i,y_i)\) and \((z_0,z)\).
The stipulated residues of \(H,Q\), and the exact scalar score
zero, after division by \(p\) (also by 2 or 3 for the higher
degrees), give
\[
 u+v=h,\qquad \lambda u+\sigma v=k,\qquad
 \lambda^2u+\sigma^2v=t_0\qquad\bmod p
\]
for known \(h,k,t_0\). If the differences before division are
not divisible by \(p\), there is simply no lift. Subtracting
\(\sigma h,\sigma^2h\) from the last two equations gives
\[
 k-\sigma h=(\lambda-\sigma)u\ne0,\qquad
 t_0-\sigma^2h=(\lambda+\sigma)(k-\sigma h).
\]
So the hidden row \(\lambda\), then \(u,v\), are determined
modulo \(p\). In particular \(z\) is fixed modulo \(p^2\), and
the true retained set supplies at most one actual \(z\).
The remaining pair is completed by its fixed **nonzero exact**
difference of cubes, with \(O_\eta(M^\eta)\) choices.

For the five anchors, choose at most three \(p\) labels, three
\(q\) labels and four \(r\) labels. Cap the true triple-cell
multiplicity at \(D_R\ll n^{1-s+4\delta}\), as is possible by
the ordinary alias average since \(s<1\). Thus this selected
subcount is
\[
 O_\eta(M^\eta J p^3q^3r^4 D_R^5)
   =O_\eta(M^\eta J n^{5-2a-2b-c+20\delta}).
\]
It saves a fixed power under \(J\le n^{1-a-b-2c-\rho}\),
\(\rho>34\delta+2\eta\). In particular the extracted tuples
need not have both \(H,Q\) divisible by \(p^2\), even though
\(pqr\) always divides each. This is not obtainable by leaving
all four \(p\)-rows visible in a Vandermonde count. It gives
an adaptive narrow-list exclusion, not a way to predict the
full pair from only the five anchors.

For example \(a=.86,b=.03,c=.02\) permits all the conditions,
including the \(p\)-sum removal of the equal-resultant branch
and the hidden-row lift exclusions, with \(\delta,\eta\)
small. No use of negative powers of the prime density is made.
These new exclusions concentrate the problem on genuine
resultant off-diagonals and spread lifted defects; they do not
complete the unrestricted cubic moment or the fixed-level fibre.

## 3. A true nonempty, prime-square-injective example

The finite script [crt_resultant_hidden_row_checks.py](../experiments/crt_resultant_hidden_row_checks.py)
uses \(p,q,r=(11,17,23)\). The four plus roots are \(12L\pm A,L\pm B\)
and the four minus roots are \(9L\pm C,10L\pm D\), ordered to give the
two opposite cyclic matchings. The taxicab identity
\(12^3+1^3=9^3+10^3\) reduces equality of cube sums to
\[
 12A^2+B^2-9C^2-10D^2=0.
\]
For the associated bilinear form \(B_0\) and its quadratic form
\(Q_0\), use the fixed integral isotropic seed \(w=(88,94,106,8)\)
and the point \(Q_0(v)w-2B_0(w,v)v\), which is isotropic for every
integer \(v\). Choose CRT residues of \(v\) proportional to
\((\sqrt3,1,\sqrt3,1)\) modulo \(p\), to \((2,1,1,-2)\) modulo \(q\),
and to \((2,1,-1,2)\) modulo \(r\). These become nonzero scalar
multiples of the requested residues when \(B_0(w,v)\) is a unit.
The three adjacent residue matchings are then the identity,
a four-cycle and its inverse. Choosing a sufficiently large
\(L=pqr\,k\) and avoiding finitely many classes of \(k\) makes
the vertices distinct even modulo \(p^2\), and makes all marked
stride lengths have their designated prime valuation one.

In the same sample the shared four-root score is nonzero, both
actual resultants are unequal \(p\)-units divisible by \((qr)^2\),
and their difference is divisible by \(p(qr)^2\). The script also
independently reconstructs each of the four hidden rows using
only its stipulated residual first/second/third coordinates.
This is a finite nonemptiness check and does not claim the
near-maximal asymptotic counts.

## 4. An extra small-prime lift, and the limit of a dominant-prime lift alone

For one block \(B=(A,B_0;C,D)\), set
\[
 f(X)=2X^3-3(A+B_0)X^2+6AB_0X .
\]
Then \(f'(X)=6(X-A)(X-B_0)\). For each \(q\)- or \(r\)-matching
between the plus and minus roots, the corresponding two
differences of \(f\)-values vanish modulo the **square** of
that prime. Thus in actual moments of this block
\[
 2t-3(A+B_0)Q_B+6AB_0 H_B\equiv0\pmod{(qr)^2}.
\]
For example \(f(C)-f(A)=(C-A)^2(2C+A-3B_0)\), so the congruence
is exact. It is also entirely a **Newton consequence**, not
an independent higher-order condition: writing \(U=A+B_0\)
and \(V=AB_0\), one has
\[
 2t-3UQ_B+6VH_B=H_B(3UH_B-3Q_B-H_B^2)
\]
as a polynomial identity (eliminate the negative pair product).
In particular divisibility by \((qr)^2\) already follows
from \(qr\mid H_B,Q_B\), and supplies no extra generic
counting factor. See the [local-lift calculation](partial-transpose-resultant-local-lifts.md)
for the mixed form and its exact scope.

At the dominant prime \(p>3\) the Jacobian of
\((H_B,Q_B,t)\) in the four signed coordinates has any three
columns invertible on the chosen residue pattern, up to the
unit factor 6 and a signed Vandermonde. Each target lift in
\(\mathbb Z_p^3\) consistent modulo \(p\) is therefore possible
locally, choosing the fourth coordinate freely and lifting
the other three by Hensel. The one-dimensional mod-\(p\)
kernel has every coordinate nonzero (its three-column minors
are units), so for two blocks the free first-lift parameter
can be chosen outside at most four classes to make their
corresponding roots distinct modulo \(p^2\). Thus true
\(p^2\)-injection and matching mod \(p\) do not, by this
local argument alone, enforce another identity on \(H,Q,t\).
The resultant still obeys its fixed polynomial identity
in those moments. This local flexibility does not say that
all such lifts occur in the same actual sparse integer set.

The division-free Newton identity and gradient factorization, and the secant formula and uniqueness, are separately verified in [CRTHiddenRowAlgebra.lean](../GoldbachResearch/CRTHiddenRowAlgebra.lean). Lean 4.36.0 built all 1762 jobs; none of these four statements depends on `sorryAx` or a native reduction axiom. This only formalizes the algebra, not an integer count.
