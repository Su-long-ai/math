# A true mixed CRT path with an independent outer stride

This strengthens the [target-scale mixed CRT path](target-scale-mixed-crt-path.md):
its outer four-root block can itself have **two true chords on
an independently chosen smaller stride**. Both sides give the
same nonzero integer subtotal. This does not require a large
second-stride bank at the scale of the path's top contact.

Let \(A\subset[1,M]\), \(n=|A|\asymp\sqrt M\), and let \(P\)
be a fixed integral cubic, on its injective one-sign tail as
in the preceding path note. Put \(F=F_A\), \(T=\int |F|^8\),
and assume \(T\ge n^{5+\delta}\), \(0<\delta<1/4\).
Take distinct primes
\[
  p\asymp P_1=n^a,\qquad q\asymp P_2=n^b,
   \qquad R_0=n^\kappa,\qquad
  0<\kappa<\min(a,b).
\]
Here \(\mathcal M\) is the full band of primes \(m\asymp R_0\),
or any fixed supplied collection of distinct positive integer
moduli \(m\asymp R_0\) of size
\(\gg R_0/(\log n)^C\) for a fixed \(C\).
Assume the strict margins
\[
 \begin{split}
 a+b&>1,\qquad 2a<1+\delta,\\
 b+\kappa&<\tfrac12+\tfrac{\delta}{2},\qquad
 a+b+\kappa<1+\delta.                                  \tag{1}
 \end{split}
\]
For the pure cube \(p,q\), and prime \(m\) if desired, may
all be inert. In the balanced choice \(a=b=1/2+\delta/8\),
one may take any fixed \(0<\kappa<3\delta/8\), for instance
\(\delta/8\). Conversely any fixed \(0<\kappa<\delta\) is
attainable with slightly asymmetric bands: take
\(a=1/2+\delta/2-\tau\), \(b=1/2-\delta/2+2\tau\) for sufficiently
small \(\tau>0\).

**Conclusion.** There are
\[
              \gg T/(P_1 R_0 (\log n)^{C+2})             \tag{2}
\]
ordered labelled actual eight-root equalities (take \(C=1\) for
prime \(m\)) with all the following properties:

* The inner block is the genuine \(p,p\) two-chord block with
  a \(q\)-contact of the preceding path note, on the common
  \(pq\)-injective set, with both \(p\)-chords private from \(q\).
* The outer block has two true nonzero \(m\)-stride chords.
  Their scalar subtotal equals the same exact inner subtotal
  \(d\ne0\). Thus \(pm\mid d\), with \(\gcd(m,pq)=1\).
* All eight roots are distinct, the **full public predicate**
  holds, the inner ordinary defect is nonzero, and the true
  nonzero resultants satisfy \(R\ne R'\).
  In particular \(p^2q\mid R\), \(m^2\mid R'\).
  For the pure cube and inert \(q\), an open path has
  \(q\nmid d,H\); a closed square has \(p^2q^2\mid R\) and
  \(pqm\mid d\).

No privacy is asserted between the outer stride and the first
inner stride. For composite moduli the number of labels per
actual tuple is \(O_\eta(M^\eta)\), and it is bounded for
prime \(m\). A composite band can for example consist of
products of any fixed number of primes of prescribed positive
exponents whose sum is \(\kappa\); its cardinality is the
required order up to logarithms.

## 1. Positive banks at the same exact level

Choose \(\epsilon,\eta>0\) sufficiently small relative to
the strict margins in (1). For \(p,q\) use the good pairs
and common \(pq\)-injective set from the
[positive deletion argument](prime-pair-injective-stride-inverse.md).
Its counting proof works at these asymmetric scales because
\(P_1P_2\gg n\) by a fixed power.
Use the mixed path polynomial \(C_{p,q}\) of the preceding
note. Its \(p\)-row cap is \(B_p=\lceil n^{1+\epsilon}/P_1\rceil\),
and \(C_{p,q}\ge |U_{p;p,q}|^2/q\) pointwise.

For each \(m\) keep only actual classes modulo \(m\) of size
\(\le B_m=\lceil n^{1+\epsilon}/R_0\rceil\), with retained
set \(A_m\), and let \(U_m\) be the signed, nonzero actual
stride bank on \(A_m\). If \(x\) is in a deleted heavy class
for \(m\), there are \(\gg B_m\) other actual roots \(y\)
with \(m\mid x-y\ne0\). Each such actual difference supplies
at most \(O_\eta(M^\eta)\) eligible moduli. Thus at a fixed
root the number of heavy deletions is
\(O_\eta(M^\eta n/B_m)\). Counting actual eighth tuples
at any one slot shows
\[
  \sum_{m\in\mathcal M}\|F_{A\setminus A_m}\|_8^8
       \ll M^\eta(n/B_m)T .
\]
For \(\eta\) sufficiently small all but a vanishing fraction of
this band have omitted eighth norm at most an arbitrarily small
fixed multiple of \(T\). The two banks need not use the same
root subfamily; every variable still comes from the original
actual \(A\).

On a fixed positive fraction of exact \(T\)-mass both retained
root sums have magnitude at least \(|F|/2\). Discard also
the sector \(|F|^2\ll P_1 n\), costing
\(O(M^\eta P_1^2n^4)=o(T)\). Cauchy across actual classes
then gives \(U_{p;p,q}\gg |F|^2/p\) and \(U_m\gg |F|^2/m\).
Consequently the genuine mixed count satisfies
\[
     \int C_{p,q} U_m^2\ \gg\ T/(p^2qm^2).
\]
The outer factor has exactly two nonzero \(m\)-chords of
the opposite combined score, which can be oriented to
give the same true \(d\). Summing over good \(p,q,m\)
gives (2) before pruning. No score condition has been
replaced by a residue completion.

## 2. The exact repeated-top error

Write \(W_j\) for the unrestricted number of nonzero actual
\(j\)-stride chords, \(D\ll M^\eta\) for the nonzero score
lift bound, \(B=\int |F|^4\ll M^\eta n^2\), and
\(T_6=\int |F|^6\le \sqrt{BT}\). Enumeration of divisors
of nonzero real root gaps gives
\(\sum_p W_p,\sum_q W_q\ll n^2\) and
\(\sum_m W_m\ll M^\eta n^2\).

The terms \(x=x'\) in the path bank have nonnegative Fourier
coefficients dominated by \(B_p\) times the original \(p\)
one-chord bank, including its \(n\)-sized zero coefficient.
Indeed the two chosen same-row mates \(y,y'\) admit at most
\(B_p\) intermediate roots \(x\). Treat the zero and nonzero
score parts of this coefficient bound separately:

* **Nonzero \(p\)-coefficient.** After summing over \(p,m\),
  the integral of the unrestricted nonzero \(p\)-bank times
  \(U_m^2\) is at most \(O(M^\eta T_6)\). Its expansion
  is an exact three-chord collision, with every chord
  nonzero, and each first actual gap admits boundedly many
  \(p\)'s and each actual outer gap admits divisor-many
  \(m\)'s. There are \(O(P_2)\) choices of the remaining
  \(q\). Thus this contribution is
  \(O(M^\eta B_pP_2 T_6)\).
* **Zero \(p\)-coefficient.** At each pair \(p,q\) it is
  at most \(B_p n\). The zero coefficient of \(U_m^2\) is
  at most \(D W_m\), by the exact nonzero score lift bound.
  Summing over all three labels gives
  \(O(M^\eta B_p n P_1P_2 n^2)\), or
  \(O(M^\eta P_2 n^{4+\epsilon})\).

Relative to (2), up to subpowers and logarithms, the first
error is at most \(n^{2+\epsilon}P_2R_0/\sqrt T\), and the
second is at most \(n^{4+\epsilon}P_1P_2R_0/T\).
These tend to zero by the last two margins of (1).
This is why the third bank can have a small independent
stride without incurring the zero-mode obstruction of a
second large stride at the top-contact scale.

Once \(x\ne x'\), common \(pq\)-injectivity gives four distinct
inner roots, as before. At zero subtotal the number of distinct-top
paths over \(p,q\) is \(O(M^\eta n^2)\) by fixing the first chord,
using the exact same nonzero score cap for the second, and then
enumerating \(q\)-divisors of \(x-x'\ne0\). Multiply by
\(\sum_m R_m(0)\le D\sum_m W_m\ll M^\eta n^2\).
Thus \(d=0\) costs \(O(M^\eta n^4)\), negligible in (2).
Indeed (1) gives \(a+\kappa<1+\delta-b\).

## 3. Public and resultant cuts survive the smaller outer bank

At nonzero \(d\), only divisor-many \(m\)'s can occur, since
\(m\mid d\) on actual outer blocks. This bounded-height divisor
factor is crucial; the total number of moduli is not multiplied
into the cost per inner path. The raw inner path count over
\(p,q\) is still \(O(n^{4+2\epsilon}/P_1)\): choose the real
nonzero \(q\)-contact and its two \(p\)-row mates, and use
\(\sum_q W_q\ll n^2\). Every outer repeat, inner/outer endpoint
repeat, whole ordinary zero, ordinary pair-sum match, or
representable distinguished triple has \(O(M^\eta n)\)
unrestricted outer completions per inner path, by the exact
proof in the main path note. Membership in \(A_m\) and the
outer stride only restrict these counts further. Hence their
aggregate cost is \(O(M^\eta n^{5+2\epsilon}/P_1)\), below
(2) because (1) implies \(\kappa<\delta\).

The square-pair comparison and the true equal-resultant
diagonal have absolute \(O(M^\eta n^4)\) costs; so does the
inner ordinary-zero branch from the exact equal-gap
factorization. All actual tuples have boundedly many \(p,q\)
labels from their nonzero path gaps, and divisor-many \(m\)
labels at nonzero \(d\), absorbed in \(M^\eta\).
These are again negligible by (1). This proves (2) with
all stated conditions. The result is a necessary structural
subfamily at failure of the fifth-power bound, not a bound
on that subfamily or on the unmarked residual.

## 4. Polynomial densities and moving integral cubics

The critical-density assumption in the statement is not needed
for the exact lower and pruning exponents. For every fixed
\(\sigma,C_1>0\), the same argument works when \(n\ge M^\sigma\)
and the nonconstant polynomial coefficients and constant term
have height \(\le M^{C_1}\), provided the roots have first been
put into a subset with injective \(P\), one nonzero sign of
\(P(x)\), and one nonzero sign of the integral depressed root
\(3Ax+B\). The height assumptions are uniform. In the preceding
proof the only uses of the relation between \(n,M\) are to make
\(M^\eta\) as small a fixed power of \(n\) as desired, and to
bound the number of primes of fixed polynomial size dividing
one nonzero actual height-bounded integer. Both hold with
\(n\ge M^\sigma\). The light bank arguments, cutoffs in (1)
and exact level counts involve only the cardinality.

Here is why the elementary outer completions are uniform in
this family. For a nonzero prescribed two-score difference
one uses a divisor of that difference and a quadratic as
before. For a prescribed same-sign sum of two values of
\(P(X)=AX^3+BX^2+CX+D_0\), use the integral change
\(Y=3Ax+B\) and the usual cubic sum factorization into
\(Y_1+Y_2\) times a definite quadratic with a constant term,
after multiplying the given score by \(27A^2\) and removing
the fixed constant contribution. If the adjusted score
vanishes, \(Y_1+Y_2\ne0\) by the one-sign condition, so the
remaining fixed nonzero definite norm has divisor-many
representations at polynomial height; a zero norm would
give \(Y_1=Y_2=0\), excluded. The signed triple factorization
in the ordinary comparisons is likewise nonzero on this
tail and uses only polynomial heights. The nonzero score
prescribed in the external representable-triple test uses
the common nonzero sign of the actual \(P\)-values, not
a restriction on the outside root. For the fixed
\((d,R)\)-resultant lift, factor the nonzero raw resultant
to obtain the relative shape. Translating the whole shape
gives a quadratic or linear polynomial in the translation;
identical constancy would require both the first and second
ordinary defects zero, impossible at nonzero raw \(R\).
These proofs are uniform up to the permitted divisor loss.

In an arbitrary such \(A,P\), partition \(A\) into a bounded
number of parts by the sign of \(P(x)\), the sign of
\(3Ax+B\), and the monotonicity intervals of \(P\).
The finitely many exact polynomial or depressed-root zeros
and derivative turning points, if present, can be put in
singleton parts. Non-singleton parts have the injective and
one-sign conditions above. If \(T_P(A)\ge n^{5+\delta}\),
Minkowski gives a part \(A_*\) with
\(T_P(A_*)\gg T_P(A)\) with absolute dimension-dependent
constant. Its cardinality \(n_*\) is itself of polynomial
density: the uniform elementary bound
\(T_P(A_*)\ll M^\eta n_*^6\) and \(\eta\ll\sigma\) imply
\(n_*\ge n^{3/4}\) for large \(n\). In particular a
singleton part cannot be selected. For any fixed
\(0<\delta'<\delta\), we have
\(T_P(A_*)\ge n_*^{5+\delta'}\) for large \(n\).
Apply the statement on \(A_*\) using \(n_*,\delta'\)
in its exponents and the original ambient height \(M\).
The outside roots in the public exclusion still extend over
the full original interval \([1,M]\). Thus every fixed-power
excess at polynomial density supplies a corresponding
actual marked subfamily; this does not require the extremal
density to be \(\sqrt M\).

In particular, to treat a putative violation of the main
\(M^\tau n^5\) estimate (\(\tau>0\)), \(n<M^{\tau/2}\) is
already eliminated by \(T_P(A)\ll M^{\tau/2}n^6\).
At the remaining densities one can use the preceding
uniform transfer with \(\sigma=\tau/2\) and a fixed
\(\delta'<\min(\tau,1/4)\). It remains to upper-bound the
actual structured counts, not to add any further density
hypothesis.

## 5. One arbitrarily prescribed small outer modulus

A different quantifier is possible without averaging the outer
modulus. Let \(m_0\le n^\mu\) be any single positive integer
chosen before the collisions (it may depend on the entire
input), where \(0<\mu<\min(a,b)\) is fixed. Impose (1) with
\(2\mu\) in place of \(\kappa\). Then the same full-public,
unequal-resultant mixed path occurs in
\[
                 \gg T/(P_1m_0^2(\log n)^2)
\]
labelled true comparisons with two actual \(m_0\)-stride
outer chords. In the asymmetric choice above this allows
any fixed \(\mu<\delta/2\) with sufficiently small margin
\(\tau\). There is no lightness claim for this predetermined
outer modulus.

Indeed use all of \(A\) in \(U_{m_0}\). Cauchy in its exact
residue classes yields \(U_{m_0}+n\ge |F|^2/m_0\);
no statistical retention of those classes is needed.
The lower per good \(p,q\) remains \(T/(p^2q m_0^2)\).
The nonzero repeated-top contribution summed over \(p,q\)
is \(O(M^\eta B_p P_2 T_6)\), exactly as before but without
the \(m\) sum. The zero repeated-top contribution is at most
\(O(M^\eta B_p n P_1P_2 W_{m_0})\), with \(W_{m_0}\le n^2\);
hence it is again \(O(M^\eta P_2 n^{4+\epsilon})\).
Replace the lower denominator \(R_0\) by \(m_0^2\) in
all the error comparisons. The zero subtotal and the
full public exclusions retain their earlier budgets with
no \(m\)-label loss. This proves the assertion uniformly
for the prescribed \(m_0\); it does not put every such
modulus on the **same** pair of blocks.

## Literature scope

The unrestricted nonzero pointwise four-root fibre is the
scalar-cubic \(t=2\) case (with the usual ambient-power
allowance in this project) of the paucity question in
[Hughes, Conjecture 1.4](https://arxiv.org/html/2201.11468v1).
Hughes's proved Theorem 1.5 handles \(t\) equal to the number
of polynomial coordinates, so the scalar result there is
the binary \(t=1\) divisor bound, not this four-root question.
[Dendrinos–Hughes–Vitturi, Lemma 5](https://arxiv.org/pdf/2012.06247)
add the ordinary defect before obtaining their four-root bound.
[Brandes–Wooley, Theorem 1.1](https://arxiv.org/abs/2602.02911)
fix all three moment defects; their corresponding fixed
nonzero-resultant information is used here, not a resolution
of the scalar projection.

The newer [Vinogradov subsystem theorem](https://arxiv.org/abs/2610.05515)
keeps both the quadratic and cubic coordinates in degree
three; [Wooley's other sharp mean values](https://arxiv.org/html/2610.05525v1)
use several coordinates of the form \(h\varphi_j(z)\).
Neither is an exact scalar mixed-path estimate with arbitrary
actual root membership. Likewise [Lai–Wu](https://arxiv.org/abs/2611.32210)
retain the ordinary horizontal coordinate together with the
cubic score. The real marked-path conditions above are
necessary arithmetic structure not supplied by those joint
moment estimates, and no transfer from their extra exact
coordinate to the unrestricted scalar score is assumed.
