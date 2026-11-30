# Near ordinary means at the true square pitch: short pairs and a failed interlacing transfer

This continues [pinned stationary length and ordinary energy](pinned-stationary-length-and-ordinary-energy.md). There is a true large near-horizontal cut for **noninterlacing** tuples, with no assumption that the score-preserving \(q^2\) matching preserves order. However even one fixed nonzero ordinary defect in the native \(p q^2\) pitch need not obey the exact-mean interlacing of Cushman--Demeter--Wu. The counterexample can have no short derivative direction; the ordered cases and the unrestricted \(H\)-distribution remain open.

Let \(f(X)=X^3+kX\) in the integral depressed coordinates on a common positive monotone tail, excluding fixed primes of the transformation. Let \(n=|A|\), \(M\asymp n^2\), \(P=n^a\), \(Q=n^{1/2+\beta}\), and \(T\ge n^{5+\delta}\). The scale to contradict is \(T/(nP Q^2)\), up to subpower factors. We count six **distinct actual** roots with equal scalar score, arranged as three positive roots \(A_1,A_2,A_3\) and three negative roots \(B_1,B_2,B_3\). The actual old \(p\)-matching is ordinary, and all three old \(q\)-matches are ordinary modulo \(q^2\). For each \(j\), write \(p(j)\) and \(q(j)\) for the positive index matched to \(B_j\) by those respective labels; these are perfect matching maps and \(p(j)\ne q(j)\). The complementary index \(s(j)\) is itself a third matching, since each positive index already has degree two in the other maps. Put
\[
 H=\sum_{i=1}^3B_i-\sum_{i=1}^3A_i\in p q^2\mathbb Z .
\]
Use the actual common \(q\) and \(pq\) light root populations \(M^\eta n/Q\) and \(M^\eta n/(P Q)\). Sorting the two signs merely changes which of the finitely many matching maps one has.

## 1. Any one short opposite-sign pair costs \(M^\eta n^3(P+L/Q^2)\)

Mark any \(A_i,B_j\) satisfying \(|A_i-B_j|\le L\), whether sorted counterparts or not, whether actually matched or not. The bound aggregated over all genuine labels is
\[
                         O_\eta(M^\eta n^3(P+L/Q^2)).    \tag{1}
\]
There are two possible exposures, at fixed actual \(p,q\) and the marked indices.

* If \(p(j)\ne i\), expose the two positive anchors other than \(A_{p(j)}\). The marked \(B_j\) has its actual \(q^2\)-source exposed and is in an actual interval of length \(O(L)\) around \(A_i\): it has \(O(1+L/Q^2)\) possibilities. A different negative root has both its references exposed; it belongs to a true \(p q^2\)-cell, with light upper \(M^\eta n/(P Q)\).
* If \(p(j)=i\), expose the two positives other than \(A_{s(j)}\), so \(A_i\) and both references for \(B_j\) are exposed. Now \(B_j\) has \(O(1+L/(P Q^2))\) possible actual values. Choose the other negative root whose \(q^2\)-source is also exposed; its actual light \(q\)-row gives \(M^\eta n/Q\) possibilities.

Both leave an exact opposite-sign binary difference at a nonzero score, because the remaining roots are distinct on an injective piece, so they have divisor-many lifts. The two positive anchors cost \(n^2\); sum \(O(PQ)\) genuine prime labels and the finitely many role choices to get (1). In particular one may remove **all nine** opposite-sign gaps up to \(Q^2 n^{\delta-a-2\beta-\xi}\) when \(2a+2\beta<\delta\), with a fixed positive margin.

## 2. With a true H-list, expose just three roots

If \(H\) is constrained to a list of \(J\) actual values (which may be given after the three exposed roots and the genuine labels), the short opposite-pair cut sharpens to
\[
                O_\eta(M^\eta n^2 P Q\,J(1+L/Q^2)).       \tag{2}
\]
Indeed expose \(A_i\) and the \(q^2\)-source of \(B_j\), choosing any second positive if these agree, then choose \(B_j\) in the true interval and \(q^2\)-cell. On choosing \(H\), the remaining one positive and two negative roots have fixed signed ordinary sum and fixed signed cubic sum (subtract the depressed linear term). If they are \(a,b,c\) in signed coordinates, their product
\[
 (a+b)(b+c)(c+a)=\tfrac13\big((a+b+c)^3-(a^3+b^3+c^3)\big)
\]
is fixed and nonzero. Its factors cannot vanish, by positivity of the unsigned tail and six-distinctness across signs. Their signed divisors determine the remaining roots in divisor-many ways. When \(s(j)\ne i\), the proof can expose both source anchors of \(B_j\) including \(A_i\), using \(1+L/(P Q^2)\) instead.

Here is the separate cheap cut when there is only a short **normalized \(H\)-list**, with no short marked pair. Use the stationed notation \((z_A,u_A;v_A),(z_B,u_B;v_B)\) at equal \(W\). Expose the actual \(z_A,z_B,q\) in \(M^\eta n^2\) ways, since the true nonzero \(z\)-gap supplies \(q\). Expose \(p\) and \(H/(p q^2)\) in \(O(PJ)\) ways. Then \(h_A-h_B\) is known for the two native \(q^2\)-lengths \(h_X=u_X-v_X\), on choosing one in \(O(1+M/Q^2)\) ways. Their known exact score difference \(D=f(z_B)-f(z_A)\ne0\) gives the center norm
\[
 3h_A (u_A+v_A)^2-3h_B(u_B+v_B)^2
      =4D-\big(\Phi(h_A)-\Phi(h_B)\big),
 \qquad \Phi(h)=h^3+4kh .
\]
The nonzero right side has a uniform divisor-size binary norm count (including the split case). If the right side vanishes, \(\Phi(h_A)-\Phi(h_B)=4D\ne0\) fixes the lengths in divisor-many ways **before** choosing \(p,H\), by the cubic difference divisor bound. Nonzero \(H\) then supplies \(p\) by divisors, and choosing one actual center in its known own \(p\)-row costs \(M^\eta n/P\); the homogeneous equation determines the other up to two choices. The entire zero-norm branch thus costs \(M^\eta n^3/P\) off \(H=0\). At \(H=0\) the signed triple product gives the familiar \(M^\eta n^3\) globally, attaching labels via nonzero gaps. The normalized-menu bound off these cheap exceptions is \(M^\eta J P n^2(1+M/Q^2)\), negligible for \(J\le n^{\delta-2a-\xi}\); the separate \(M^\eta n^3\) common-mean exception is negligible since \(a+2\beta<\delta\). This bound does not require either a geometric window or noninterlacing.

## 3. A wider true near-H cut for noninterlacing

Sort \(A_1<A_2<A_3\) and \(B_1<B_2<B_3\). For equal scalar score, if the two extrema point in the same direction, the middle points in the opposite direction by strict monotonicity of \(f\); this is precisely the usual interlacing, after exchanging sides if needed. Thus in the noninterlacing case we can take
\[
 U=B_1-A_1>0,\qquad V=A_3-B_3>0 .
\]
Write \(d_i=\int_0^1 f'((1-t)A_i+tB_i)\,dt\) for the actual three sorted secants. They obey \(0<d_1<d_2<d_3\). The scalar equation, with \(B_2-A_2=H-U+V\), gives the exact positive identity
\[
              d_2 H=(d_2-d_1)U+(d_3-d_2)V .              \tag{3}
\]
The actual overall span \(X_0=\max(A_3,B_3)-\min(A_1,B_1)\) is at most the sum of the two own spans: their intervals overlap, or equal scalar score is impossible by monotonicity. Integrating \(f'=3x^2+k\) gives \(d_3-d_1\gg X_0^2\); indeed \(x_3^2-x_1^2\ge(x_3-x_1)^2\) and Jensen on the segment suffices. If all roots are of comparable high height \(M\), it gives \(d_3-d_1\gg M X_0\). Since \(d_2\ll M^2\), (3) proves at least one **actual sorted opposite-pair gap** of size
\[
 L\ll H(M/X_0)^2,\qquad\text{or }L\ll H M/X_0
       \text{ in the comparable high case}.
\]
The pair is not assumed to be a \(q^2\)-contact; (2) handles exactly that issue.

In particular suppose \(X_0\ge M n^{-\rho}\), \(|H|\ll B P Q^2\), \(B=n^\mu\ge1\). At each \(p,q\) the true \(p q^2\) pitch gives \(J=O(B)\). Equation (2) therefore bounds this **whole noninterlacing sector** by \(O(M^\eta n^2 P^2 Q B^2 n^\rho)\) for comparable high roots, and similarly with \(2\rho\) in the general tail. It is power-small at the forced scale if
\[
 2\mu+\rho+3a+3\beta<1/2+\delta
 \quad\text{(or replace \(\rho\) by \(2\rho\)).}            \tag{4}
\]
This permits a window of about \(n^{1/4}\) true pitch steps for small parameters and macroscopic spans, substantially beyond the short universal menu. No such physical span or near-horizontal window is extracted from the general excess by this lemma.

## 4. Exact scalar and native square pitch do not suffice for robust interlacing

There is a concrete identity of two positive triples:
\[
(t+124d)^3+(2t+99d)^3+(10t-870d)^3
         =(t-124d)^3+(2t+136d)^3+(10t-869d)^3 .           \tag{5}
\]
For \(t\gg d>0\) the minimum on the left is larger but its maximum is smaller. With \(d=pq^2\) and \(t=pT\) nonzero modulo \(q\), the three corresponding pairs are genuine exact-depth-two contacts in distinct unit derivative \(q\)-rows; all true own \(p\)-gaps can be matched by a 3-cycle. In stationary notation take the first pair as \(z_A,z_B\), the second as \(u_A,v_A\), and the third in opposite order as \(u_B,v_B\). Thus the absolute ordinary defect is \(210p q^2\), and the six exact scalar scores match as in the required stationary comparison. At critical height \(t\asymp M\), this is \(o(M)\). The fixed derivative ratios of (5) are subject to the existing small-direction cut; that feature can be removed without making the normalized ordinary defect large.

To verify a strengthened variant, write \(A=(1,2,10)\), \(E=(0,235,-1739)\), \(D=(248,-37,-1)\) and \(Q_D(z)=\sum_i D_i z_i^2\). We have
\[
 \sum D_i A_i^2=\sum D_i A_iE_i=0,\qquad
 3\sum D_i E_i^2+\sum D_i^3=0.
\]
Take \(K\) a power of two and odd \(j\in[1,cK]\) for a sufficiently small fixed \(c>0\). Rotate coordinates 2 and 3 of both \(A,E\) by the same \(Q_D\)-isometry, fixing coordinate 1:
\[
 R=\frac{1}{\ell}
 \begin{pmatrix}K^2-37j^2&-2Kj\\74Kj&K^2-37j^2\end{pmatrix},
 \qquad \ell=K^2+37j^2.
\]
With centers \(Z=R(A t+E d)\) (including the unchanged first coordinate), use actual roots \(Z_i\pm D_i d\). Their cube-score difference is \(6d Q_D(Z)+2d^3\sum D_i^3=0\) by the three identities. Their corresponding gap signs are unchanged, and their real slopes remain positive and distinctly ordered. Taking \(d=j_0 p q^2\), with \(q\nmid j_0\) and \(d=o(t)\), makes their absolute ordinary defect \(420j_0 p q^2\) and makes both sorted extrema cross.

Integrality does not make \(d\) a multiple of \(\ell\). Exclude \(q,31\mid\ell\). Since \(K\) is a power of two, \(\ell\) is odd and \(\gcd(2Kj,\ell)=1\). Because the numerator matrix has determinant \(\ell^2\), one linear numerator congruence modulo \(\ell\) implies the other. In the first row its coefficient of \(t\) is \(c_t=2(K^2-37j^2)-20Kj\equiv-4j(37j+5K)\bmod\ell\). If an odd prime divides this and \(\ell\), then it divides \(62K^2\), hence is 31 (37 cannot divide \(\ell\)). Thus take \(t=pT\), use the single solvable congruence for \(T\bmod\ell\) after factoring \(p\), and choose \(T\asymp M/p\), \(q\nmid T\). This makes all actual roots integral and multiples of \(p\).

Modulo \(q\) the three derivative values are a common nonzero factor times the squares of the three entries of \(RA\). Their cleared numerators are
\[
 K^2+37j^2,\quad 2(K^2-37j^2)-20Kj,\quad
 10(K^2-37j^2)+148Kj.
\]
They are pairwise nonproportional polynomials modulo every sufficiently large \(q\), as one sees already from constant and linear coefficients. Thus any proposed nonzero derivative relation with coefficients of absolute value \(\le L_0<q\) eliminates at most four \(j\bmod q\), for each pair of derivatives. When \(L_0^2\ll K<q\), one can choose \(j\) avoiding these \(O(L_0^2)\) exceptions and all zero or repeated derivatives and forbidden denominators. This avoids short directions even modulo \(q\), hence modulo \(q^2\), while preserving (5)'s crossed extrema at the native pitch. There are many physical \(T\)'s since \(p\ell\ll M\) in the small-power regime. Padding the resulting roots if desired gives \(n\asymp\sqrt M\).

This is a pointwise obstruction, not a large exact moment. With \(j_0=1\) it is in the cheap normalized-defect and short-gap cuts, despite escaping the derivative short directions. Taking \(j_0\) to grow with a suitable fixed power offsets those two cutoffs and still keeps \(H=o(M)\); if one takes \(j_0\) beyond (4)'s range, the broader noninterlacing cut is not asserted. The simple displayed family has a fixed native length ratio between its two stationary chords (\(-1/37\) in one orientation), so it is still subject to the existing [small-ratio cut](pinned-stationary-length-and-ordinary-energy.md#3-repeated-length-at-the-same-exact-level-is-cheaply-removed). The displayed version also uses one shared $p$-row. It is a native-matching witness, not a witness with pairwise distinct actual $p$-rows or a claim of escaping every known marked sector.

## 5. What does not transfer from the primary CDW proof

[Cushman--Demeter--Wu v3, Lemma 2.5 and Propositions 2.6, 3.5](https://arxiv.org/html/2608.12316v3) use equality of **both** coordinates. The order of a whole exact planar fibre is what yields their first rank-gap recurrence; their second estimate uses separation of true planar chord vectors in cones and a sufficiently small thickening preserving exact planar vector identities. Merely requiring that the two ordinary sums be in the same class modulo the genuine \(p q^2\) is not that recurrence, as the actual crossed-extrema examples exhibit. Likewise moving a stationary minus role to \(-v\) retains the odd cubic score but puts that role on a concave arc, not on the common strictly convex graph required by the interlacing lemma.

For each supplied shift \(H\) one can retain the scalar with Cauchy on the actual two-coordinate representation arrays:
\[
 \sum_{S,W} r_L(S,W)r_R(S+H,W)\le \|r_L\|_2\|r_R\|_2.
\]
That inequality does not gain a square root when summed over many pitch shifts: on the horizontal lattice the sum of \(J\) positive translation operators has \(\ell^2\) norm \(J\), as witnessed by a long constant interval. This is an operator obstruction, not an assertion that actual cubic coefficients realize that worst case. Equal role-specific affine translations cancel when the same types occur on both sides, so they do not remove a varying \(H\). The new cut (4) deals with an explicit near-H noninterlacing slice using real roots, not with all remaining ordinary defects or the desired exact scalar mean.
