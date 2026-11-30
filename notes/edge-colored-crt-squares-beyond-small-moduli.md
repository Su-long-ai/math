# Actual-edge colors retain an anchored CRT square at larger moduli

This improves the \(2(a+b)<\delta\) direct small-modulus range for a
four-root CRT square. It retains real, distinct roots and a nonzero
outer level, not necessarily four distinct residue vertices. It is a
structural inverse and not an upper bound for the remaining cubic fibre.

Fix an integral cubic \(P\) and use its positive-integer tail where
scores are injective and the depressed coordinates and depressed scores
have fixed nonzero signs. At a fixed \(M\), choose \(A\) from that tail
in \([1,M]\) maximizing \(T_8(A)/|A|^5\) over nonempty subsets of the
tail. Write \(n=|A|\), \(T=T_8(A)\), and suppose \(M\le n^C\) and
\(T\ge n^{5+\delta}\) with fixed \(\delta>0\).
Take \(p\asymp n^a,q\asymp n^b\) distinct primes, where \(a\ge b>0\)
and
\[
                        a+b<1,\qquad 2a+b<1+\delta.
\tag{1}
\]
For all but a power-small fraction of prime pairs (allowing a subpower
factor), there are
\[
                  \gg T/(pq)^2
\tag{2}
\]
ordered true eight-root collisions, all eight actual roots distinct,
with one actual alternating CRT square and four actual outer roots
supplying its **nonzero** signed cubic subtotal. At comparable moduli
this reaches \(pq=n^{2/3+\sigma}\) for any \(0<3\sigma/2<\delta\)
and \(2/3+\sigma<1\). We use the extremal choice only to preserve
\(T\) after dropping a small number of heavy-cell roots.

## 1. Color actual edges, not the residue vertices

In the bipartite CRT graph retain each actual \(x\) as one edge,
even when two edges have the same pair of residue vertices. Let \(X_e\)
be its Hermitian adjacency matrix contribution, with the two
orientations carrying \(e(\alpha P(x))\) and its conjugate. Thus
\[
       H=\sum_e X_e,\qquad \sum_e X_e^2=\operatorname{diag}(\deg v).
\]
Put \(S=\|H\|_{S_4}\), \(V=\sum_v\deg(v)^2\). The polynomials
\(I_4(\alpha)\) of oriented chronological four-step walk phases with
four **different actual edges** satisfy
\[
                         I_4(\alpha)\ \ge\ cS^4-CV .
\tag{3}
\]
There is no phase averaging in (3); the polynomial is real by reversal.

Indeed, color actual edges independently with four uniform colors and
let \(H_i\) be their four matrix sums. The expected expansion of
\(\operatorname{tr}(H_1H_2H_3H_4)\) is \(4^{-4}I_4\), since an actual
edge cannot carry two colors. Each \(H_i\) has mean \(H/4\).
For the centered sum \(Y_i=H_i-H/4\), expansion of
\(\mathbb E\operatorname{tr}(Y_i^4)\) leaves only a single index repeated
four times or two indices each repeated twice. Independence for a fixed
color and vanishing mean remove all other terms. The coefficients are
bounded by one, and
\[
 |\operatorname{tr}(X_e X_f X_e X_f)|
       \le \|X_e X_f\|_{S_2}\|X_f X_e\|_{S_2}
       =\operatorname{tr}(X_e^2 X_f^2).
\]
All other two-pair orders have the same upper by cyclicity. Hence
\((\mathbb E\|Y_i\|_{S_4}^4)^{1/4}\ll V^{1/4}\), including parallel
edges independently. Telescope the product against \((H/4)^4\);
Schatten Hölder in the trace and ordinary Hölder on the joint color
probability space give error \(O(V^{1/4}(S+V^{1/4})^3)\).
When \(S\) is a sufficiently large multiple of \(V^{1/4}\) this is
smaller than half the main positive trace; otherwise their magnitudes
are \(O(V)\). This proves (3).

## 2. Keep the outer phases, then count their forbidden repeats exactly

Across primes, a fixed nonzero ordinary difference admits only
\(O_{C,a,b}(1)\) choices of prime factors in these ranges. The average
number of ordered nonidentical aliases is therefore \(n^{2-a+o(1)}\)
for the \(p\)-axis, \(n^{2-b+o(1)}\) for the \(q\)-axis, and
\(n^{2-a-b+o(1)}\) for the product cells. For any small fixed \(\eta>0\),
the bounds with \(n^\eta\) losses hold except for a power-small
fraction of pairs, by Markov. Delete cells of size more than
\(D=n^{1-a-b+3\eta}\). Their ordinary nonidentical alias budget shows
that only \(O(n^{1-2\eta})\) actual roots are removed. Write \(B\) for the
remainder. The extremal property gives
\(\|F_{A\setminus B}\|_8\le T^{1/8}(|A\setminus B|/n)^{5/8}\);
Minkowski then gives \(T_8(B)=(1-o(1))T\). In the resulting graph
\(V\ll n^{2-b+\eta}\) and every product cell has size at most \(D\).

The constant left and right vectors on its two vertex parts still
give \(S\ge |F_B|/\sqrt{pq}\). Multiply (3) by \(|F_B|^4\) and integrate.
The error is \(O_{P,\eta}(M^\eta n^{4-b+\eta})\), using the scalar
fourth moment. The condition \(2a+b<1+\delta\) makes this lower order.
The integrated expansion now counts real inner squares with different
actual roots and any four actual outer roots at their signed subtotal.
All coefficients are nonnegative counts after integration, regardless
of the possible sign of \(I_4\) pointwise.

For zero subtotal the inner root score is zero and the four outer
score is zero. In the inner square choose one actual matched pair
modulo \(p\); the true actual alias bound supplies \(O(n^{2-a+\eta})\)
choices. The other opposite-sign pair is then chosen by its fixed
**nonzero** score in divisor-many ways (inner scalar injectivity).
The outer zero score costs \(O(M^\eta n^2)\) by the scalar fourth moment.
This is \(O(M^\eta n^{4-a+\eta})\), again negligible by \(a\ge b\)
and (1).

For the remaining nonzero subtotal there is no need to spend an
unrestricted \(n^5\) budget to exclude repetitions. Choosing the two
residue labels on each axis and the four actual edges in their cells
gives at most
\[
                         O((pq)^2 D^4)
\tag{4}
\]
possible inner squares, also when some residue vertices repeat. For
a fixed such square at exact nonzero subtotal, if one outer root
coincides with an inner root, pin it. The remaining signed triple at
its fixed score has \(O(M^\eta n)\) lifts: choose its singleton sign
and complete the equal-sign binary sum by the nonzero depressed
binary factorization. If two opposite outer signs repeat, choose
their common root in at most \(n\) ways, and their remaining binary
difference is a prescribed nonzero value. If two equal outer signs
repeat, choose the repeated root in at most \(n\) ways, and complete
the other two slots by their prescribed binary sum. A zero adjusted
binary sum cannot arise on the chosen one-sign tail. All repeat
positions are finite in number. Thus by (4) their full contribution
is \(O(M^\eta n^{5+12\eta}/(pq)^2)=o(T/(pq)^2)\).
Equations (3) and (4) count genuine edges even in a cell of high
multiplicity. This proves (2).

## 3. Remaining transversality

The inner square still satisfies the exact
[nonzero fixed-defect identities](anchored-crt-squares-at-fifth-threshold.md),
including \((pq)^2\mid R\). In the pure cube, any fixed outer block
allows only divisor-many choices of \(p,q\) from its nonzero score.
The new exponent exceeds the height-relative \(pq\sim M^{1/3}\)
threshold when \(n\asymp\sqrt M\). In particular it exceeds the range
where the [regular fixed-corner family](fixed-corner-regular-crt-square-obstruction.md)
guarantees a polynomial number of completions. This is not a proof
of a small fixed-corner fibre beyond that range. A true residue-vertex
repetition is also not excluded by actual-edge coloring. The useful
next arithmetic test is a residue-constrained three-root cubic
surface after one real corner, now allowing \(pq>M^{1/3}\), or an
upper for the weighted outer-level mean of these exact large-pitch
squares. Relative label factors must be compared with (2), not with
the whole unweighted eighth moment.
