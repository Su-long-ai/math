# Support — a flat CRT Sidon obstruction outside the cubic hypothesis

**A noncubic model, not a counterexample to the main moment.** Strict root
privacy, signed root/score injectivity, exact binary score uniqueness,
polynomial heights, true two-prime integer carries, a singleton cell
selector, the ordinary trims and the peeled flexible menus do not alone
rule out a dense totally flat code-score graph. The following model
retains all those facts but assigns score labels that are **not** the
values of any one cubic on its actual roots. It indicates precisely
where a purely combinatorial argument about the
[flat alternative](support-flexible-anchors-mixed-exact-cycle-sums.md)
needs genuinely additional arithmetic input.

## 1. Actual pairs, integer scores, and a fully separable selected matrix

Take a large prime \(r\) and \(n=(r-1)/2\) labels \(x=1,\ldots,n\).
Let \(b_x=x^2\bmod r\) be the integer representative in \([1,r-1]\).
Choose distinct primes \(p,q>2r\) with \(p,q\asymp r\), and positive
integer multipliers \(U,V\) both units at \(p,q\).
Set the artificial score
\[
                         w_x=qU x+pV b_x.
\]
Primes at this scale can be chosen, for example, from disjoint
dyadic intervals by Bertrand's theorem. The particular choice
\(U,V\asymp r^4\) (adjust a bounded number of integers for the unit
condition) permits sizable scores of height \(O(r^6)\); small height
is not needed in any of the count arguments.

For a pair of different labels \(x,y\), the two actual score
coordinates are \(x+y\) and \(b_x+b_y\), respectively, after undoing
the fixed unit scales mod \(p,q\). These are integer intervals of
length less than \(p,q\), respectively, so their modular values
determine the same integer values. If two pair cells coincide, the
two sums \(x+y\) and \(x^2+y^2\bmod r\) agree. Then \(xy\bmod r\)
agrees because \(2\) is a unit, and the unordered roots of the
corresponding split quadratic over \(\mathbb F_r\) determine
\(\{x,y\}\). Consequently all \(\binom n2\) actual binary pairs
occupy distinct CRT cells, so each exact binary score also has
multiplicity one (two if ordered).

In this chosen matrix the exact entry is simply
\[
        \mathsf S_{ij}=qU\, i+pV\, j,\qquad
        i=x+y,\quad j=b_x+b_y .
\]
A row and a column are each true matchings, since the individual
score residues are injective there. In fact each individual
score map is injective **up to sign** at both primes: the two
coordinates \(x\) and \(b_x\) are positive, distinct in their
respective lists, and the sum of any two of either coordinate is
less than the corresponding modulus. (For \(b_x\), the only
square collision mod \(r\) would be equality or negatives of \(x,y\),
and the latter cannot occur in this half-interval.)

All occupied rectangles have zero exact alternating sum, and the
row and column carries are the actual integers
\(pV(j-j_0)\) and \(qU(i-\eta)\). They are nonzero when the two
rows and the two columns differ, and the complementary prime
does not divide either one. The occupied-cell graph has
\(\asymp n^2\) edges on \(O(n)\) vertices per side. Twice applying
Cauchy--Schwarz to its degree and codegree sequences gives
\(\gg n^4\) rectangles (the diagonal subtractions each cost at
most \(O(n^3)\)). All but \(O(n^3)\) have eight distinct labels:
adjacent cell pairs are disjoint by the matchings, so a repeated
label can only occur in opposite corner pairs. Such a pair of
opposite cell pairs has \(O(n^3)\) choices with a common root
and determines its possible rectangle uniquely.

## 2. Physical roots and true ordinary cores

Assign actual positive integer roots \(z_x\) to labels \(x\) by
taking positive CRT representatives of two independent uniform
permutations of \(1,\ldots,n\) at \(p,q\). This keeps signed raw-root
injection. For any one of the just-counted strictly private
rectangles, expose seven of its assigned residues at one prime.
The ordinary-sum diagonal for the eight real roots has coefficient
\(\pm1\) on the last unexposed residue, so at most one of the
\(n-7\) remaining possibilities can be bad. Thus by expectation a
choice of the two permutations has only \(O(n^3)\) of the private
rectangles on either of the two modular ordinary diagonals. The
assigned map \(z_x\mapsto w_x\) still retains all genuine integer
score, mark, and matrix identities, since none used the raw
representatives except this additional ordinary test.

The scores are not required to be cubic, and the artificial data
can be made provably noncubic: fixing four actual roots first
establishes the only possible cubic interpolant (not constant,
since their scores differ). For a fifth root choose among four
different positive lifts of its retained CRT residue. At most three
can have its prescribed score under that interpolant. None of
this alters either ordinary modular cut. All roots remain of
height \(O(r^2)\) and the scores of height \(O(r^6)\), preserving
the cubic-scale height allowance. One may also lift a root by
one \(pq\) to ensure \(M\asymp r^2\).

## 3. What kind of mixed-sum condition can still be flat

The dynamic peeling in the flexible-anchor theorem costs
\(o(n^4)\) here and thus keeps a genuinely dense selected
rectangle family on this model. Its entire score matrix
has the row/column potentials just displayed, not merely zero
voltage on a few short cycles. Even the mixed-sum rectification
condition can hold in this model for every fixed bounded length
\(2k\): choose \(q>4kr\), still at \(q\asymp_k r\), and \(p>2r\).
For any chosen lists of reference cells on fixed rows, the variation
of their alternating integer sum is \(pV\) times an integer in an
interval of length at most \(4kr<q\). Since \(pV\) is a \(q\)-unit,
reduction mod \(q\) on this entire mixed integer sumset is
injective. The prime-scale constants in this last variant depend
on \(k\); it is not a statement for any arbitrarily preassigned
prime interval. The completely flat matrix and the dense ordinary-off
rectangles already hold with fixed absolute comparable prime scales.

The [finite regression](../experiments/check_support_abstract_flat_sidonic_crt.js)
uses \(r=97,p=197,q=227,n=48\), all 1128 distinct actual pairs,
2380 exact rectangles, 1963 with eight genuine different roots, and
1920 strict ones retaining both modular ordinary cuts. It verifies
the native divisor labels exactly, and verifies nonzero degree-four
interpolation coefficient on the first five input-score points
so this fixture is not the restriction of any rational cubic.
These are counts in the stated artificial score model only.
