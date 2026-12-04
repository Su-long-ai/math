# Fixed genuine diagonal with many superlinear two-axis prime names at critical height

**A scope-specific obstruction, not a counterexample to the scalar
eighth.** The ambient score-isolation conditions on the
[original positive two-axis receiver](../notes/original-superlinear-two-axis-ambient-exactification.md)
do not imply a subpower menu for the two prime names after exposing just
the two full actual opposite diagonal chords. For each fixed
\(0<\beta<1/7\) there are actual positive cube-root sets \(A\), of size
\(n\to\infty\) and height \(M=n^{2+o(1)}\), and **one fixed pair of
actual disjoint diagonal chords**, with \(\gg n\) different pairs of
actual opposite chords and marks \(p,Q\asymp n^{1+\beta}\).
Both marks are individually distinct across these leaves. The missing
four roots are all different across leaves. Every rectangle has true
nonzero exact two-axis scores, all eight roots are signed-isolated in
the whole ambient \(A\) at both marks, and each of its full integer
chord scores is isolated modulo \(pQ\) in the whole two-root dictionary.
The first-prime ambient competitor budget \(n^{2}/p\) holds up to a
polylogarithmic factor. This is a genuine fixed-diagonal local
obstruction; it does not produce a full old hard dyad at fixed \(t\).

## 1. A real affine carrier and its two true score conditions

Take the following integer functions, in this order:
\[
 \begin{split}
 x_1(u)&=243u,&\quad x_2(u)&=1600u-6356119,\\
 x_3(u)&=484u-2589340,&\quad x_4(u)&=1587u-6219840.
 \end{split}
\]
For \(f(x)=x^3\), put
\(I(u)=f(x_1(u))-f(x_3(u))\) and
\(H(u)=f(x_2(u))-f(x_4(u))\).
Direct expansion gives
\[
 I(u)+H(u)=K=1195189757240774841\ne0 ,
\]
with all four affine slopes distinct. In particular nontrivial
differences of two coordinate cubes of the same leaf are
polynomials of degree three. Take a common actual base parameter
\(v\) and diagonal chords \(G=I(v),J=H(v)\) with their displayed
ordered roots. The missing chords for actual parameter \(u\) have
scores \(I(u),H(u)\), and
\[
    t=G-I(u)=H(u)-J,\qquad h=G-H(u)=I(u)-J .
\]
Thus an off-diagonal equality of \(I\)-scores at the first mark
lies on the conic \(C:(I(u)-I(v))/(u-v)=0\), and the other
mark lies on the cubic \(D:I(u)+I(v)=K\).
No carrier asserts \(t=0\) or \(h=0\) over the integers.

These curves are smooth and geometrically integral over all sufficiently
large good primes. Write \(I(X)=aX^3+bX^2+cX+d\), translate to remove
its quadratic term, and call the resulting linear coefficient \(\ell\).
If the translated constant is \(d'\), set \(k=2d'-K\).
The conic is smooth when \(a\ell\ne0\). The affine cubic can be
singular only if \(k=0\) or \(27ak^2+16\ell^3=0\), by taking
both derivatives \(3aX^2+\ell=0\). Infinity is smooth and
transversal for both curves, since their respective leading binary
forms have distinct roots at all primes away from \(3a\).
At 229 the translated origin is 12 and the four tests
\(a,\ell,k,27ak^2+16\ell^3\) give \(53,165,69,72\), respectively.
This also proves the characteristic-zero tests are nonzero.
Smooth projective plane curves of positive degree are geometrically
integral here: distinct components would intersect by Bézout.

At each prime we can delete a fixed number of points to ensure all
eight roots \(x_j(v),x_j(u)\) and all eight individual cubic values
are nonzero and signed distinct. Also delete \(2I(v)-K=0\) at both
primes, and \(u=v\) at the conic prime (these cuts are proper).
There are 220 own-rectangle comparisons of one of the four directed
chord scores with any *different* ordered non-diagonal chord among
its eight raw slots. For each comparison remove its equality on
**at least one** of \(C\) or \(D\), where it is not an identity.
This prevents simultaneous false equality at \(p\) and \(Q\) within
the 8-slot rectangle. An exact finite certificate for all properness
checks is \(v=20000,u=69\) at the conic and \(v=20000,u=118\) at the
cubic, both in characteristic 229: each root-sign test holds at
both points, and every directed chord comparison is unequal
at one or both. This certifies properness over characteristic zero
by monic polynomial division in \(u\), with leading coefficient
a unit at 229; thus it persists at all but finitely many primes.
After each necessary cut only \(O(1)\) points are lost, by Bézout.
Since \(t+h=2I(v)-K\), surviving marks satisfy \(p\mid t\),
\(Q\mid h\), \(p\nmid h\), \(Q\nmid t\); in particular both integer
defects are nonzero.

## 2. Simultaneous physical supply in a box at the critical exponent

Let \(m\to\infty\), \(P=m^{1+\beta}\), and
\(N=\lceil m^2(\log m)^6\rceil\). Use separate fixed-width prime banks
\(p,Q\asymp P\), each containing \(\gg P/\log P\) large good primes,
and \(u,v\) in an integer interval of length \(N\) inside \([N,2N]\).
At every pair \(p,Q\), with \(R=pQ>N\), the number of points of
this box reducing to the live \(C\) at \(p\) and live \(D\) at \(Q\)
is \(\gg N^2/R\), as follows.

Each modular curve has \(p+O(\sqrt p)\) or \(Q+O(\sqrt Q)\)
live points, respectively. Every nontrivial additive linear
Fourier coefficient is \(O(\sqrt p)\) or \(O(\sqrt Q)\).
Indeed a nonzero linear function of the two affine coordinates
has a simple pole at at least one of the respective curve's
two or three distinct geometric points at infinity: a nonzero
linear form on the infinity line cannot vanish at all these
points, and that line is transversal. Use the bounded-conductor
additive curve Weil bound, as in the
[rank-one sheaf construction of Katz](https://web.math.princeton.edu/~nmk/charsum15.pdf).
The simple pole excludes an Artin–Schreier coboundary.
The previously removed \(O(1)\) points do not change these estimates.

Complete the two physical intervals modulo \(R\), using the
normalized \(\ell^1\) Fourier norm \(O(\log R)\) for each
interval indicator. The full CRT curve sum at the zero vector is
\((p+O(\sqrt p))(Q+O(\sqrt Q))\). At any other frequency vector,
its CRT product has at least one oscillating curve factor,
and in absolute value is \(O(P^{3/2})\), including a vector which
is zero in one modulus only. The interval count is therefore
\[
       \frac{N^2}{R}(1+O(P^{-1/2}))
                          +O(P^{3/2}(\log R)^2).
\]
The error is smaller by a fixed power since \(\beta<1/7\).
This uses a genuinely short box \(N<R\), not uniform CRT lifts
of height \(P^4\).

Summing over the two prime banks gives \(\gg N^2/(\log P)^2\)
marked integer pairs. For fixed \(u,v\) both actual integer
defects are nonzero and \(O(N^3)\); each has only \(O_\beta(1)\)
prime marks in these banks. Hence there exists a single actual
\(v\) with a candidate list \(\mathcal S\) of
\(\gg N/(\log P)^2\) distinct \(u\)'s. For each \(u\) choose
one certified pair \(p_u,Q_u\). This list is broad enough
for the ambient pruning; no additional congruence restrictions
are imposed on unsigned integer equality.

## 3. Whole-dictionary pruning without losing the fixed diagonal

Sample \(m\) distinct members of \(\mathcal S\) uniformly and form
the tentative ambient dictionary from the four base roots and
all four roots of each sample. The following bounds are conditional
on one reference leaf \(u_i\) in the sample, fixing its actual
two primes. The other samples are still uniform without replacement.

* For a prescribed native residue at \(p_i\) or \(Q_i\), any one
  outsider affine coordinate, or its cube, has \(O(N/P)\)
  possible parameters in the entire box. Thus an accidental
  raw/score signed alias of a reference root with any outside
  root happens with probability
  \(O(m(N/P)/|\mathcal S|)=o(1)\). The already certified
  own eight slots have no such aliases. This also excludes
  repeated raw roots among all retained leaves.
* For each one of the four reference chord scores, an outside
  directed competitor sharing it modulo \(R_i=p_iQ_i>N\)
  permits \(O(1)\) parameters for a genuinely outsider leaf,
  after freezing the other leaf when the two outsides are different.
  The univariate equation is cubic with at most three roots
  at either prime, and each CRT class contains at most one
  box parameter. When both outsider roots are from the same
  leaf, the polynomial still has degree three since its two
  slopes are distinct. The finitely many primes of zero leading
  coefficient are absent for large \(m\). Competitors contained
  in the reference/base eight slots have already been excluded.
  The chance of any outsider collision is consequently
  \(O(m^2/|\mathcal S|)=o(1)\). We may discard exact score
  aliases too, although the desired isolation would allow them.
* The same competitor count at \(p_i\) alone allows
  \(O(N/P)\) choices after one outsider parameter is frozen.
  Its expected physical total is
  \(O(1+m^2(N/P)/|\mathcal S|)
    =O(1+m^2(\log P)^2/P)\).
  Markov permits a polylogarithmic enlargement of the usual
  first-prime bound while losing \(o(1)\) of these sample leaves.
* Other sampled leaves using the same \(p_i\) number in expectation
  \(O(m(N/P)/|\mathcal S|)=o(1)\): with this \(p_i\) and
  the single fixed \(v\), the live conic has at most two possible
  residues of \(u\). Similarly for \(Q_i\) the cubic has at most
  three. So one can also require no repeated names on either axis.

Every use of \(O(1/|\mathcal S|)\) or \(O((N/P)/|\mathcal S|)\)
under sampling without replacement can replace the denominator by
\(|\mathcal S|-2\); a tested possible competitor involves at most
two other sampled leaves. The expected fraction of failed
reference leaves is \(o(1)\); choose a sample and delete all
failed leaves. This can only improve the tests on the other leaves.
Thus the final actual ambient \(A\) has \(4+(4-o(1))m\) roots,
all \(O(N)\) and positive, one fixed true diagonal, and
\((1-o(1))m\) alternative physical completions with pairwise
distinct names on each axis. The usual CRT dictionary lookup
still works *once* the prime names are supplied.

**Limit of the obstruction.** The true \(t=I(v)-I(u)\) is
different for different surviving \(u\) by eventual strict
monotonicity of \(I\). This is not the simultaneous excess on
one original \(p,t,U\)-roster, nor an obstruction to averaging
across adversarially different diagonals. It also does not retain
every possible prescribed extra determinant sieve: for this
low-degree family an extra compatible test can recognize its
affine carrier. What fails is a pointwise subpower reconstruction
or branching estimate inferred from just the actual two marks,
strict root/score isolation, first-prime competitor control,
and the ambient CRT dictionary of the displayed diagonal.

[Exact BigInt regression](../experiments/check_support_diagonal_prime_name_obstruction.js)
verifies the 229 certificates and gives twelve different actual
marked completions in a single 52-root ambient dictionary with
the same true diagonal and no false chord score at either CRT
product. This finite fixture checks the physical chart; the
asymptotic count follows from §§2–3.
