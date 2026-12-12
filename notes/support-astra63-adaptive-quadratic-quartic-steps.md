# Source-adaptive signed quadratic and quartic shift receivers

**Proved exact receivers, not a supplier or the main upper.** This is complementary to [the cubic source-adaptive receiver](support-astra63-early-true-secant.md) and [the full signed chord pencil](support-astra63-signed-square-chord-pencil.md). All target conditions here are **true integer or rational** equations, not modular conditions.
 
Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and \(f\) be fixed integral cubic. Work in its positive monotone inflection coordinates \(f(t)=t^3+\kappa t\) after a fixed integral affine change and sign. Discarding the \(O_f(1)\) bounded exceptional original roots costs \(O_f(T^{7/8})\), where \(T=T_8(A)\), by Hölder on a fixed root. Also take all positive scores \(f(t)>0\). Let \(P,Q\) be the actual source and target quartets on the same true score \(z\); let \(\epsilon_i=\pm1\) with two of each and put \(D_i=Q_i-P_i\). The available signed reading of an integer/rational polynomial \(\phi\) is
\[
                    W_\phi(P,Q)=\sum_i \epsilon_i\phi(\epsilon_iD_i).
\]
A menu is chosen after the four true \(P_i\), with up to \(J\) entries and no dependence on the individual \(Q\). Finite fixed choices of slot orders or sign patterns are harmless.

1. For \(\phi_P(t)=t^2+\nu_P t\), with arbitrary source-dependent \(\nu_P\) and offset \(h_P\), the exact test \(W_{\phi_P}=h_P\) accepts at most
\[
                       O_f(T^{7/8})+LJ(n^4+n^{5/2}\sqrt T).          \tag{1}
\]
It does not allow an arbitrary affine target function as the right hand side.
2. For \(\phi_P\) of degree exactly four, with arbitrary lower coefficients and arbitrary affine \(h_P(Q)\) on the right of \(W_{\phi_P}=h_P(Q)\), the same estimate holds. A sharpened critical-height estimate is
\[
 O_f(T^{7/8})+LJ\left(
 n^4+n^2\sqrt{\min(n,M^{1/3})T}+n^{5/2}\sqrt{n^4+T_{\rm joint}}
 \right),                                                       \tag{2}
\]
where \(T_{\rm joint}\) is the actual same-total inventory with both \(f\)-score and raw sum equal. At \(M\le n^{2+o(1)}\), the latest [Lai–Wu v2 restriction theorem](https://arxiv.org/abs/2611.32210v2) gives \(T_{\rm joint}\le n^{4+14/15+o(1)}\): in the depressed model the linear term in \(f\) cancels under the true raw sum, and the coefficient alphabet after normalization uses only \(O_f(M)\) consecutive positive integers. In particular at \(T\asymp n^5\), \(J=n^{o(1)}\), (2) is at most \(n^{5-1/30+o(1)}\).

For real coefficients, normalize the nonzero leading coefficient of a test and then solve the consistent rational linear equations on all actually accepted observations (the leading part is held fixed). This retains all accepted tuples with polynomial-height rational coefficients, by taking a maximal independent subset of the bounded number of potential columns. It is just an overcount; no rational approximation of individual accepted eight-tuples is used.

## 1. Common curves after two source owners

Write \(F_3(X)=\sum_iX_i^3\). For a quadratic test in target variables, the common degree-two top is \(Q_2(X)=\sum_i\epsilon_i X_i^2\). For two sources \(P,R\) subtract their quadratics. The linear top is, up to uniform scaling,
\[
                     L(X)=\sum_i c_i X_i,\qquad
                c_i=\epsilon_i(P_i-R_i)+\tau
\]
for a common scalar \(\tau\). This is why an arbitrary affine RHS is not included for degree two. If all \(c_i\) are the same (in particular if \(L=0\)), then \(R=P+t\boldsymbol\epsilon\). Such pairs share the two raw pair sums in either perfect matching of opposite square signs.

If \(L\ne0\), a positive-dimensional component at infinity would be a common component of the plane conic \(Q_2|_{L=0}\) and the plane cubic \(F_3|_{L=0}\). The conic is not identically zero (the nondegenerate quadric contains no plane). A line on the Fermat cubic is obtained by pairing two opposite cube values: to see this without any list of the 27 lines, parametrize the line by its coordinate linear forms in two variables. The cubes of up to four nonproportional nonzero binary linear forms are linearly independent, by the Vandermonde determinant on their projective slopes. Within each proportional group the cubes must cancel; there must therefore be exactly two groups of two, with ratio \(q^3=-1\) within each. If the line also lies on \(Q_2=0\), then \(q^2=-\epsilon_j/\epsilon_i\), which forces \(q=-1\) and opposite signs in each pair. The plane \(L=0\) must have equal \(c_i,c_j\) in those pairs. Thus the corresponding two raw pair sums agree between \(P\) and \(R\).

A common irreducible conic would leave a rational residual Fermat line in this plane: both the conic and cubic are over \(\mathbb Q\), so their linear quotient is. The Fermat paired ratios are now rational and hence equal to \(-1\). Write \(S_1,S_2\) for these paired sums and \(r_1,r_2\) for the paired differences. On the containing rational plane \(S_2=k S_1\), apart from the cases of an identically zero \(S_1\) or \(S_2\). If both pairs have opposite signs, \(Q_2|_{L=0}\) is proportional to \(S_1(r_1\pm k r_2)\), already reducible. If each pair has equal signs, the residual cubic conic and the quadric are, respectively and up to scalars,
\[
 (1+k^3)S_1^2+3(r_1^2+k r_2^2),\qquad
 (1-k^2)S_1^2+r_1^2-r_2^2 .
\]
Proportionality forces \(k=-1\), again reducible. If \(S_1=0\) or \(S_2=0\) identically, the \(r_i^2\) of that pair is absent from the residual cubic conic; in the opposite-sign pairing the quadric is already reducible. This handles every possible common conic.

For quartic tests, normalize the leading coefficient first. The common leading form is \(Q_4=\sum_i\epsilon_i X_i^4\). Subtract the two receivers and then a common multiple of the true-score cubic; the next top is
\[
                    \sum_i\epsilon_i(P_i-R_i) X_i^3 .
\]
If its coefficients are constant, again \(R=P+t\boldsymbol\epsilon\). Otherwise the two cubic tops define a rational projective line in the **cubed** coordinates \(Y_i=X_i^3\). Parametrize it by rational linear forms \(\ell_i(u,v)\), including any zero ones. Group nonzero forms by proportionality. Divide by a nonzero base form. Distinct nonbase group ratios are independent cube classes in \(\mathbb C(u/v)\) because their respective simple zeros are distinct. On each irreducible component of the inverse image under cubing, the signed fourth powers associated with distinct classes are linearly independent over \(\mathbb C(u/v)\) (after dividing by the signed fourth power of one base coordinate). Thus \(Q_4\) can vanish identically on a component only if each group has at least two coordinates, hence two groups of two. In a pair the coordinate ratio \(q\) satisfies \(q^3\in\mathbb Q^\times\), \(q^4=\pm1\), so \(q\in\mathbb Q\), \(q=\pm1\). The signed fourth power requires opposite \(\epsilon\)'s, and the common true-score infinity form requires \(q=-1\). The remaining cubic coefficients in those pairs are equal, again giving the same two raw pair sums between \(P\) and \(R\).

In either proof, for each fixed \(P\) the exceptional \(R\)'s with the same two raw pair sums number at most \(L\): the original total score with two fixed positive raw sums is a definite quadratic in their respective raw differences, so apply the uniform imaginary norm bound. There are only two possible opposite-sign pairings. Their common target counts may be the whole score bin \(r_z\), but they contribute at most \(L r_z^2\) to the squared incidence sum. In all other cases the infinity intersection is finite, so the affine intersection has dimension at most one and bounded degree. Intersect each curve with a nonconstant coordinate to bound its alphabet points by \(O(n)\). Within \(z\), Cauchy and the source pair count give \(E_z\ll r_z+r_z^{3/2}\sqrt{Ln}\). Summing \(r_z^{3/2}\le n^2\sqrt T\) after Cauchy gives (1), including the quartic version.

## 2. Better quartic codegrees away from finitely many true directions

Over the reals, the common infinity curves of \(F_3=Q_4=0\) consist only of the two opposite-sign pairings. This follows from the real two-multiset uniqueness of the signed cube sum together with the unsigned fourth-power sum. To check uniqueness, fix the signed cube sum \(C\). At \(C>0\), the both-positive and the mixed-sign branches give fourth sums on opposite sides of \(C^{4/3}\), with equality only at a zero root. On the both-positive branch the strictly convex fourth-over-third power determines the unordered pair; on the mixed-sign branch it increases strictly with the magnitude of the negative cube while \(C\) stays fixed. Reflect for \(C<0\); when \(C=0\) the two magnitudes in each pair agree. Apply this with the positive-\(\epsilon\) pair and the negated negative-\(\epsilon\) pair.

Write a projective point on either line as \((u,-u,v,-v)\) with the \(+\epsilon\) slots first in each pair. When \(uv(u-v)\ne0\), the first two infinity forms \(F_3,Q_4\) are transverse, by their explicit gradients (the two within-pair gradient ratios are proportional to \(u\) and \(v\)). Their common tangent then is the line itself. The third cubic on the line is
\((c_i-c_j)u^3+(c_k-c_l)v^3\) with \(c_i=\epsilon_i(P_i-R_i)\). Outside the already paid full-line case, its root there is simple. Thus only the finitely many **real** directions \(u=0,v=0,u=v\) can be nonreduced infinity points. Incidence with one of the first two imposes equality of a fixed raw pair sum between \(P,R\); incidence at \(u=v\) imposes equality of the full raw sum \( \sum P_i=\sum R_i\).

The total first type of source pairs across all true score levels is \(Ln^4\). For one fixed common raw pair sum \(s\), the difference of the pair scores is \((3s/4)(r^2-(r')^2)\) in the depressed model. If nonzero it fixes \(s,r-r',r+r'\) up to divisors after the other four roots are fixed; if zero both true pair scores match and ordinary binary energy squared is \(Ln^4\). The total second type is \(T_{\rm joint}\). Each has worst common codegree \(O(n)\) after the full-line codes already paid.

For the remaining source pairs any real infinity point of the bounded-degree intersection is reduced. A plane conic component therefore has no double real point at infinity; if it had a single double conjugate point, that point would necessarily be real. Thus a rational geometrically irreducible conic on this intersection has a nondegenerate quadratic part at infinity (possibly indefinite). Choose a coordinate plane projection injective on its affine plane. If necessary interpolate its coefficients from at least five actual integer points to ensure polynomial height. Complete squares to a quadratic norm. In the split case use divisors, in the imaginary case use the ideal norm argument, and in the real nonsplit case its generators differ by units of exponential growth, of which only \(O(\log M)\) fit the polynomial-height box in both embeddings. A zero norm on a geometrically irreducible conic is impossible after square completion. This gives \(L\) points. No real affine line in the true cubic score level can contain a point of the positive orthant: in a neighborhood of that point the score is strictly convex along any nonconstant line. Non-geometrically integral rational components again give only boundedly many rational intersection points between geometric components. On every degree-\(\ge3\) curve use [uniform Pila, Theorem A](https://www.numdam.org/item/AST_1995__228__183_0.pdf) to obtain \(LM^{1/3}\), and retain the independent \(O(n)\) bound.

Consequently the squared incidence sum over all targets is bounded by
\(N+L\min(n,M^{1/3})T+Ln(n^4+T_{\rm joint})\) for one test per source. The targets across all levels number \(n^4\). Cauchy over them, followed by a sum over menu indices, proves (2). Both the compact cubic receiver and the quartic one concern exact early masks, not the original modular stock without an extra read.
