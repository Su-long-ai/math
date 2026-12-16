# Owner-pose tilt: exact finite comparison and its genuine diagonal deficit

2026-12-16 UTC. The global smooth-energy target remains **OPEN**.
This note gives a fully positive, finite-height comparison with arbitrary
bank valuations, a separately paid low-private sector, and a literal
smooth counterexample to discarding the comparison diagonal.

## 1. Actual local kernel, including common powers

Fix one of the three physical pairings as the score pairing. Its two
signed pairs \(X=(x_1,x_2),Y=(y_1,y_2)\) have the same nonzero
integer sum or signed difference \(s\), with the sign fixed in both
pairs. The two other physical orientations of a word are called
match and flip: they join equal slots or opposite slots of \(X,Y\).
Fix a bank prime \(p\), tilt \(C_p>1\), and \(0\le\theta\le1/2\).
Let \(t_X=\min(v_p(x_1),v_p(x_2))\le v_p(s)=v_s\), similarly \(t_Y\),
and \(t_g=\min(t_X,t_Y)\). If \(t_X<v_s\) then both valuations in \(X\)
equal \(t_X\). Only at \(t_X=v_s\) can a positive extra valuation
occur, and it occurs in at most one slot: write its depth as \(l_X\)
and its owner as \(+\) or \(-\). This uses the actual signed
integer equation and also covers unequal valuations.

The baseline \(C_p^{2t_g}\) is a positive-semidefinite kernel of the
two \(t\)'s, by its nonnegative level increments. If both books are
at \(v_s\), they can add
\[
 C_p^{2v_s}\{C_p^{\min(l_X,l_Y)}-1\}
 \begin{cases}1-\theta&\text{equal owners},\\
 \theta&\text{opposite owners}.\end{cases}
\]
At each depth the matrix on the owners is
\(\begin{psmallmatrix}1-\theta&\theta\\ \theta&1-\theta\end{psmallmatrix}\),
which lies between \(0\) and \(I\) in PSD order. Replacing it by \(I\)
is the matching comparator; its exact local value is
\(C_p^{v_p(\gcd(x_1,y_1))+v_p(\gcd(x_2,y_2))}\).
Products over arbitrary real bank primes preserve this domination
by the Schur product theorem and telescoping. Thus for **any**
sharp finite pair inventory and arbitrary fixed pair weights,
the quadratic comparison holds with both books identical;
the bilinear Cauchy version follows using the weighted feature
vectors. No residue averaging or uniform cofactor distribution
is used. The common-to-all weight in both inputs and comparator
is exactly \(\prod_p C_p^{2v_p(g)}\). On unrestricted homogeneous
primitive deconvolution this is the same Euler factor on each
side whenever \(\prod_p(1-C_p^2p^{-\beta})^{-1}\) exists.
This is not a justification for dividing a sharp finite sum by
the unrestricted Euler product.

For a genuine word, write \(W_i=\prod_p C_p^{r_{i,p}}\) where \(r_{i,p}\)
counts the **two** pair gcd depths in orientation \(i\), and
\(F=\sum_w\max_i W_i(w)\). On a fixed distinct ordered pair \(i,j\),
frame the word by the third score, using \(i\) as match and \(j\)
as flip. Excluding common depths, a prime contributes extra depth
to at most one of match or flip. For \(K\) an upper bound on the
number of relevant distinct primes per word and \(\theta=1/(2K)\),
relative to \(W_i\) the loss from weakening the matching depths
is at most the constant factor \((1-\theta)^K\), while the gain is
at least
\[
 1+\theta\sum_{\substack{p:\ r_{j,p}>2v_p(g)}}(C_p-1)
\]
by multiplication of nonnegative factors. There is no upper
bound \(C_p\ll K\) needed for this first moment. Thus the
**full** weighted first moment of cross marks in orientation \(j\)
under \(W_i\) is \(O(KF)\), with both comparison diagonals retained.
The statement remains valid with differing sign pair charts and
a sum over their nonzero scores.

## 2. Why this first moment is the correct size, but not yet usable

For \(L=\log T\), bank \(L^{1+\kappa}<p\le L^{3/2}\), and
\(C_p=p^a\), take \(1/3<a<.35\) and \(K\asymp L/\log L\).
Choose the best orientation of a source word, then one genuinely
private valuation-one prime \(p\) on a fixed slot. The source
weight on its two pairs factors exactly as their within-pair
weights. Cauchy on the real score gives the old-old and
marked-marked comparisons. In the latter \(p\) repeats in
a cross orientation but not in the copy pairing \(i\).
The weighted Cauchy sum over \(p\) would therefore cost
\[
 F\left(K\sum_{p\le L^{3/2}}p^{-a}\right)^{1/2}=o(KF)
\]
if the first-moment bound survived on the same admissible
nontrivial stock and the native comparison diagonals were paid.
At a fixed nonzero comparison score a private B copy has a
literal diagonal with the two repeated roots in the crossing
orientation, not in its native weight \(W_i\); do not confuse
that diagonal with the matching comparator needed for the
weighted cross first moment. The latter explicitly rewards it.

## 3. Separately pay low supply on imbalanced primitive true words

This is an **unconditional absolute bound for the stated sector**,
including all private higher powers and unequal valuations;
it does not remove either positive comparison diagonal.

Let \(B\) be the above bank. In a primitive, nontrivial two-versus-two
equality let orientation \(i\) maximize the bank tilt. Suppose the
total bank logmass of all actual private primes at valuation one
is \(\le \epsilon\log T\) and the total bank logmass of repeated
primes in the other two orientations is also \(\le \epsilon\log T\).
Repeated logmass here may be counted using depth; it bounds the
squarefree product of those primes. Let \(G_1\le G_2\) be the actual
**full** two internal gcds in orientation \(i\). Since the word is
primitive they are coprime, and their product divides a single
nonzero score of magnitude at most \(2T\). Put
\(G_1G_2=T^{\rho+o(1)}\) in dyadic size bins.

Choose \(G_1\) first, and its two actual divided roots. After
division by its internal gcd, a bank prime at residual valuation
one is either a divisor of \(G_1\), a genuinely private
valuation-one prime, or a minor-orientation repeated prime.
The first part is divisor-many, the second and third form
a smooth product of height \(T^{O(\epsilon)}\). Small primes outside
\(B\) contribute \(T^{O(\kappa)+o(1)}\) possibilities by Rankin at
the frozen cutoff \(L^{1+\kappa}\). All remaining factors of
each divided root are genuinely powerful smooth integers.
At height \(H\le T\) there are \(T^{o(1)}H^{1/6}\) such integers:
write \(u^2v^3\) with squarefree \(v\), count \(u\), and apply
the smooth reciprocal sum to \(v^{-1/2}\). Thus choosing \(G_1\)
and both its divided roots costs \(T^{1/3+O(\epsilon+\kappa)+o(1)}\),
since the smooth \(G_1\) exponent is \(1/3\) and the two roots
together save \(G_1^{-1/3}\).

Their real score now fixes \(G_2\) up to divisor-many choices
already among the divisors of \(s/G_1\); do not sum a height-sized
menu of possible quotient scores. For \(G_2\) fixed, remove the
same three sorts of coefficient parts in the second pair.
A nonzero signed binary equation with two powerful smooth roots
of height \(H=T/G_2\) has at most \(T^{o(1)}H^{2/15}\) solutions,
uniformly in fixed coefficients of polynomial height.
Indeed write \(u_i^2 v_i^3\). If both squarefree \(v_i\le H^{1/5}\),
there are \(T^{o(1)}H^{2/15}\) cube-factor choices, and the
binary quadratic norm equation for fixed cubes has \(T^{o(1)}\)
solutions. For a nonzero norm of polynomial height, ideals above
its divisors give the divisor bound in a quadratic field;
bounded real quadratic associates cost \(O(\log T)\), and
the rational split case is ordinary factorization. If either
\(v_i>H^{1/5}\), enumerate that entire powerful root in
\(T^{o(1)}H^{1/6}(H^{1/5})^{-1/6}=T^{o(1)}H^{2/15}\)
ways and the other is fixed.

Since \(G_2\ge T^{\rho/2-o(1)}\) and the bank tilt is
at most \((G_1G_2)^a\), this sector's total tilted count is
\[
 T^{1/3+(2-\rho)/15+a\rho+O(\epsilon+\kappa)+o(1)}
 \le T^{2/5+a+O(\epsilon+\kappa)+o(1)}.
\]
Choose the fixed margins small enough; this is strictly below
\(T^{3/4}\). It does not require a primitive weighted extremizer
or infer anything from a synthetic stock.

## 4. The exact finite obstruction and remaining test

For the full genuine \(5\)-smooth inventory at height \(8\),
the literal sum \(11\) gives exactly
\((3,8),(5,6),(6,5),(8,3)\).
At the two bank primes \(2,3\), their owner words are all four
different. On the coefficient for selecting both labels,
the matching comparator has **no** nontrivial word, while
mixed owners retain the genuine \(6+5=3+8\) and its reorderings.
Deleting both the ordered and reversed pair diagonals therefore
invalidates the otherwise exact matrix inequality. At
\(\theta=1/5,C_2=7,C_3=11\), the untruncated owner kernel has
nontrivial sum \(744/5\) versus the matching \(72\); the whole
difference \(384/5\) is the mixed two-label coefficient.
With just one selected label, the two physical diagonal poses
can be matched by their summed coefficients; that identity
does not tensor to mixed label sets after diagonal removal.

This is not a small general error. Choose \(T^{1/3+o(1)}\)
actual root products from each of two disjoint top-prime
palettes, using \(\lfloor\log T/\log y\rfloor\) distinct primes
each in \([y/2,y]\). The products are at most \(T\) and
\(T^{1-o(1)}\) in size. Their ordered pair diagonals are primitive.
The matching comparison gives them weight \((ab)^a\), at
least \(T^{2/3+2a-o(1)}\) total. Even the untruncated diagonal
**deficit** need not be small: at \(\theta=1/(2K)\), those
same words have \(2\lfloor\log T/\log y\rfloor\) active
matching primes, so the lost diagonal fraction is bounded
below for \(K\asymp\log T/\log y\). A common-gcd normalization
alone cannot cure this.

A cutoff on the actual selected product \(D\le T^\rho\) can
pay the corresponding primitive diagonal at
\(T^{2/3+a\rho+o(1)}\) by smooth counting after allocating
the labels between the two roots. In particular a sufficiently
small fixed \(\rho<1/4\) pays it for \(a\) close to \(1/3\).
However, cutting the coefficient sum does not preserve the
multiplicative secondary gain when the selected primary cap
is already saturated. A two-owner cell with a singleton in
each mixed profile is precisely the problematic case; duplicate
coverage or the untruncated PSD calculation cannot pay it.
The next falsifiable test is a genuine upper on those
degree-one mixed-owner cells with intermediate label-product
height, or another same-stock comparison that preserves the
weighted cross gain without introducing the tilted trace.
No proof of such an estimate is claimed.

[Exact branch regression, 379 real score cells and 35,839
word pairs](https://github.com/Su-long-ai/math/actions/runs/49727601455/job/153185770080)
checked depth formulas, PSD by rational Schur elimination,
nontrivial common powers and the complete four-pair witness.
Finite checks corroborate these formulas, not any asymptotic
energy exponent.
