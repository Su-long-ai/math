# A literal order-three character of the actual fresh Vieta trio

**Pure cubic scalar E8 is OPEN.** This note concerns the *actual* group point in the fresh inert field of [the three-bank matching](https://github.com/Su-long-ai/math/blob/39b52883da820b3a3b77b9dc30109548e5a6805f/notes/original-three-bank-elliptic-matching-contact.md), not its old rational first digit. The fixed-field descent formula supplies a genuine nonprincipal cubic character of that same point, with a private-divisor conditional completion. It does not supply a beyond-Haar lower on the actual mixed-score roster, which cannot be replaced by this fixed-score completion.

## 1. Exact descent and the physical Vieta formula

Let \(q>3\), \(q\equiv2\bmod3\) be an actual fresh prime. Put \(\omega^2+\omega+1=0\), \(\sigma=1+2\omega=\sqrt{-3}\) in \(\mathbb F_{q^2}\), with conjugation \(\omega\leftrightarrow\omega^2\). Let \(\chi_3\) be either fixed nontrivial cubic character of \(\mathbb F_{q^2}^{\times}\). On \(E_1:v^2=u^3-432\) define
\[
               \delta(O)=1,\qquad \delta((u,v))=\chi_3(v+12\sigma).
\]
This is a nonprincipal group character of \(E_1(\mathbb F_q)\), of order three. One explanation is the reduced Tate pairing over \(\mathbb F_{q^2}\) with \((0,-12\sigma)\): \(v+12\sigma\) has divisor \(3(0,-12\sigma)-3O\). Use the usual value at \(O\). The order-three point is Frobenius-anti-invariant. The q-Frobenius has trace zero (the Fermat parametrization gives \(q+1\) points) and its square is \([-q]\); hence \(E_1(\mathbb F_{q^2})=E_1[q+1]\). Modulo triples its plus and minus eigenspaces both have dimension one over \(\mathbb F_3\), and the plus eigenspace is the image of the actual \(E_1(\mathbb F_q)\) (apply \(2(1+\mathrm{Fr})\) to any lift of a plus class). The pairing with the anti-invariant order-three point vanishes on the minus eigenspace because its target \(\mu_3\) is also Frobenius-anti-invariant. Nondegeneracy therefore makes it nontrivial on the plus eigenspace. No assumption that \(9\nmid q+1\) is needed.

For a physical raw pair \(P=(x,y)\) put \(\alpha(P)=x+\omega y\), \(\ell(P)=x+y\). Its normalized Fermat point \((x/\sqrt[3]a,y/\sqrt[3]a)\), \(a=x^3+y^3\), maps to
\[
 u=\frac{12\sqrt[3]a}{x+y},\qquad
 v=\frac{36(x-y)}{x+y}.
\]
Hence \(v+12\sigma=12(3+\sigma)\alpha(P)/\ell(P)\). Every unit in \(\mathbb F_q\) is a cube, so for the three points of the genuine Vieta trio \(Z(P,Q)\) the total constant is a cube, and exactly
\[
                    \delta(Z(P,Q))=\chi_3(\alpha(P)\alpha(Q)\alpha(R)).   \tag{1}
\]
Here \(R\) is the actual rational Vieta third point. The real scores \(a,b=a-t,S\) and raw gaps needed below are assumed q-units in the displayed chart, including \(W\ne0\). All are fixed nonzero polynomial-height unary quantities of a real transition on the original old-live stock, so the usual pre-choice avoidance over the fresh bank can impose these gates at \(1-o(1)\) marginal. This is not a substitution for at-pole evaluation when a displayed denominator vanishes.

Let \(A=\alpha(P), B=\alpha(Q), L=\ell(P), M=\ell(Q)\), and put \(\beta=A+B,\ \gamma=A-B,\ W=(x-X)^3+(y-Y)^3\) with \(Q=(X,Y)\). The line is \((P+Q+z(P-Q))/2\). Its three score-zero parameters are
\[
 -\beta/\gamma,\quad -\bar\beta/\bar\gamma,\quad -(L+M)/(L-M).
\]
The sum of these roots is exactly the genuine Vieta parameter \(r\), by comparing the quadratic coefficient on the same scored line. The cubic minus Vieta's own score \(S\) has roots \(w,-w,r\), with \(w^2=1-4t/W\). The latter equality is polynomial and does not require an actual square root in the fresh field. Evaluating the two factorizations at \(z=-\beta/\gamma\) proves
\[
 \delta(Z(P,Q))=
 \chi_3\!\left(\frac{\beta^2-\gamma^2}
 {\beta^2-(1-4t/W)\gamma^2}\right).                              \tag{2}
\]
The dropped multiplicative factors are cubes or nonzero in \(\mathbb F_q\). Directly summing the other two score-zero roots gives another **characteristic-zero exact** factorization over \(\mathbb Q(\omega)\):
\[
 \alpha(R)=-
 \frac{(A-B)(L\bar A-M\bar B)}{(L-M)(\bar A-\bar B)},\qquad
             t=A L\bar A-B M\bar B .                             \tag{3}
\]
Thus the fresh character is a fixed-field function of the actual raw roots despite the canonical points living over different score cube-root fields. For example, if a prime ideal of the Eisenstein ring divides \(A-B\) but not \(3t\,a\,b\), all the other factors of
\[
                           \frac{AB\alpha(R)}{\bar A\bar B\bar\alpha(R)}
\]
are units there apart from the two copies of \(A-B\). To check this, \(A,B,\bar A,\bar B\) are units; equality of both \(A=B\) and \(\bar A=\bar B\), or of \(A=B\) and \(L=M\), would give equal raw points and divide \(t\) (away from 3); and \(t\equiv A(L\bar A-M\bar B)\) on the first congruence. Also \(LA-MB\equiv A(L-M)\). Such a prime therefore enters the norm-one descent class with valuation \(2v(A-B)\equiv-v(A-B)\bmod3\). This is a fixed-support implication, not a forecast or a name-price bound for the whole class.

## 2. Private Kummer boundary on complete fixed-score sections

Fix actual P at the fresh q with \(a,b=a-t\) both units and \(t\ne0\bmod q\). Allow the other raw pair Q to vary over the genuine Fermat curve \(X^3+Y^3=b\) in the field, completed as a smooth projective genus-one curve. Let \(F\) denote the rational function inside (2), defined over \(\mathbb F_{q^2}\) on that curve. Since Fq scalars are cubes, evaluating \(\chi_3(F)\) is equivalently a nontrivial order-three character of the norm-one torus evaluated at \(F/\bar F\); the characters differ by inversion because \(1-q\equiv-1\bmod3\).

On the geometric line \(\gamma=0\), \(B=A\ne0\). It intersects the affine \(b\)-curve in two points counted with multiplicity: after setting \(B=A\) the remaining two linear factors of \(X^3+Y^3\) have nonzero quadratic leading product, since the field has characteristic \(>3\) and \(A\ne0\). Their zeros lie away from the three Fermat boundary points as well when working with this affine polynomial. At either such intersection of multiplicity \(e\in\{1,2\}\), the other two factors \(\bar\gamma\) and \(\ell(P)-\ell(Q)\) of \(W\) are nonzero: their simultaneous zero with \(\gamma\) would give \(P=Q\), impossible since \(t\ne0\). Thus \(W\) vanishes to order e; the expression \(F\) itself is a unit with value 1 since \(t\gamma^2/W\) vanishes and \(\beta=2A\ne0\). In the conjugate formula the denominator has a pole of order e (its \(4t\bar\gamma^2/W\) term), while the numerator \(4\bar A\bar B\) is a unit since \(a,b\ne0\). Hence \(F/\bar F\) has a private pole of order e, nonzero modulo three.

This proves the norm-one cubic Kummer sheaf is geometrically nontrivial on the completed raw Fermat section; it is tame of bounded conductor (Lang character cover on the nonsplit torus). Its complete sum is \(O(\sqrt q)\) by the curve trace bound, excluding the bounded raw holes. The same bound holds after multiplying an arbitrary Fq rational multiplicative character factor of bounded rational degree, since its order divides \(q-1\) and is therefore coprime to three, so it cannot cancel the private three-part. A bounded-degree additive rational decoration cannot cancel the tame three-part either. This applies to the *literal fresh order-three group character*, not a character on a surrogate rational jet. It is uniform in the actual unit parameters \(a,b,P\); all degrees are fixed.

The original fixed-\(t\) matching has a varying a, and at each exact a only a subpower number of actual edges. Completing the whole \(b=a-t\) curve independently for every a adds a new free variable; it is not a norm bound with the original physical weights at the needed scale. In the actual fresh group co-bin, (1) yields equal cubic characters on both shores, but that is a consequence of exact group equality and carries the corresponding Haar collision baseline. It gives no automatic positive surplus on a nonprincipal mode, and it does not impose an equality of old normalized rational jets at q.

## 3. The full fresh group spectrum on the completed inverse problem

The fixed-score completion can be made uniform over **all** nonprincipal characters of the literal group \(E_1(\mathbb F_q)\). The following gates explicitly describe where this holds. Continue with unit a,b, \(a\ne b\); require \(a+b\ne0\bmod q\). For an upper anchor P require also
\[
        c_i(P)^3\ne4b,\qquad b^2c_i(P)^3\ne4a^3
        \quad (c_i\in\{\ell,\alpha,\bar\alpha\}).                \tag{4}
\]
At fixed field \(a,b\) at most \(O(1)\) P fail (4), since each nonconstant \(c_i\) has degree two on the raw Fermat curve. On the original positive typed actual transitions the exact failures are already cheap before selecting a new q. The complex \(c_i=\alpha,\bar\alpha\) have nonreal cubes for positive distinct x,y, so cannot equal either real expression in (4); their rational norms are genuine nonzero polynomial-height tests. Apply the analogous gates to Q as anchor with a and b reversed as well. For the real \(c_i=\ell\), an exact equality in either test puts the actual opposite score in cubeclass \(2\). This follows immediately by passing to cubic classes in \(\mathbb Q^\times\). The true old matching has only \(L\) such edges by the fixed-class receiver in the three-bank source. All transitions with either score in class 2 cost \(Lm^2\) in its true matching energy: there are only \(Lm\) possible such transitions, and each fixed-t row list has at most \(Lm\) others. After this deletion all tests exclude only a vanishing proportion of the genuine fresh q bank **per transition by height**; \(a+b>0\) over the integers. The inequalities do not become free if the fresh q is selected adversarially after reading its test failures.

### The actual cover and the degree-six Vieta map

On the complete raw curve \(\mathcal E_b:X^3+Y^3=b\), write its three affine linear coordinates \(c_i(Q)\). They are units on its affine part and each has degree two: fixing a nonzero value of \(c_i\) is equivalent to fixing the ordinary sum after a cubic-root-of-unity change of a coordinate. The critical nonzero finite \(c_i\)-values are given by \(c_i^3=4b\) in the nonzero chart: the other affine coordinate fits a quadratic whose discriminant is proportional to \(4b-c_i^3\). (There may be a further branch over 0 or infinity in the projective degree-two map; only the nonzero finite test values are used.)

From (3) and its cyclic versions, the genuine Vieta score \(S\) has six simple finite poles on the three lines
\[
          c_i(Q)=c_i(P)
\]
and six simple finite zeros on the three lines \(c_i(Q)=(b/a)c_i(P)\). Here are the non-cancellation checks. Each line has two simple points by (4). Two distinct pole lines force \(Q=P\), impossible. Two distinct zero lines force \(Q=(b/a)P\), which is impossible since \(a\ne b,\ a+b\ne0\). If a pole line and a different zero line meet, taking the product of the three affine linear coordinates \(L A\bar A\) forces the third coordinate to equal its value at P, hence \(Q=P\), again impossible. Values on the same linear function cannot be both since \(a\ne b\) and they are units. At a pole line one coordinate \(c_i(R)\) has a simple zero and the other two simple poles. At each zero line just the corresponding cyclic quadratic factor in (3) vanishes, so \(S\) has a simple zero. At infinity every factor ratio in (3) is a unit: the relevant affine function \(\ell,\alpha,\bar\alpha\) has a double zero at its own infinity flex and simple poles at the other two, so the orders cancel. One also sees these cancellations using \(M B\bar B=b\), which writes every quadratic factor as a unit multiplied by the difference with its target zero-line value divided by the corresponding \(c_i(Q)\).

The cyclic cubic cover \(\mathcal C_P:\ z^3=S\to\mathcal E_b\) is therefore geometrically connected and of genus \(13\) by Riemann–Hurwitz (twelve simple tame branch points). The actual normalized R map \(\mathcal C_P\to E_1\) has degree six. In fact the ratio \(\alpha(R)/\overline{\alpha(R)}\) on \(\mathcal E_b\), by (3), has a double pole at each of the two \(\bar\gamma=0\) points and a simple pole at each zero of \(LA-MB\); there are no cancellations or other poles, by the preceding line tests and the infinity check. Its degree is \(6\). The projection to this direction on \(E_1\) has degree three, as does the raw Kummer cover, so the normalized R degree equals six. The Q normalization map has degree three. All these degree statements hold geometrically, with separable maps in the stated characteristic.

A nontrivial character of order prime to 3 of the geometric fundamental group of \(E_1\) cannot become trivial under pullback by R. If it did, R would lift through its cyclic étale isogeny of the character's order, which would divide \(\deg R=6\). The only possibility is order 2. That lift gives a map of degree three to an elliptic curve alongside the degree-three Q map. If the two subfields differ they generate the full field (prime degree three over the first), so the [Castelnuovo–Severi genus bound, Stichtenoth Thm. 3.11.3](https://link.springer.com/book/10.1007/978-3-540-76878-4) would give at most \(3+3+(3-1)(3-1)=10\), contradicting \(13\). If their subfields coincide then R is invariant under the original cubic deck, impossible: the deck sends the nonconstant R to its nontrivial CM rotate. This proof does not assume that a nonprincipal character always remains nontrivial under a nonconstant morphism.

### Relative characters and the weighted scope

For two anchors \(P,P'\) on the same field score a, the \(S_P,S_{P'}\) covers are geometrically linearly disjoint for all but \(O(1)\) choices of \(P'\) per P. Namely on one private pole of \(S_P\) of each of the two types \(\gamma=0,\bar\gamma=0\), exclude anchors whose \(S_{P'}\) is not a unit or whose descent ratio has any hole there. Each exception is a fixed finite list of linear/quadratic conditions on \(P'\) against the irreducible cubic \(\mathcal E_a\), by the equality lines and (3). The private pole now proves independence of the actual two radicands in the geometric cubic quotient. Work on their degree-nine compositum curve; its genus is bounded absolutely by tame Riemann–Hurwitz in the two degree-three steps.

A group character \(\psi\) on the actual \(E_1(\mathbb F_q)\) gives an unramified Lang sheaf on \(E_1\) with the corresponding order. Suppose the pullback along \(Z(P,Q)-Z(P',Q)\) were geometrically trivial. Its prime-to-3 part, if nontrivial, would also be trivial. Rotate only the first R by the genuine cubic deck. Comparing the two pullbacks gives triviality of \(R^*([\omega-1]^*\mathcal L_\psi)\). For the prime-to-3 part, neither the isogeny \([\omega-1]\) of degree three nor the second cubic extension can kill the character; the result just proved excludes this. For the \(3\)-primary part, raise to a nontrivial order-three power. The fixed-field norm-one descent ratio from (2) represents its geometric pullback after reduction, also on the compositum: the function \(v+12\sigma\) with divisor three times the torsion divisor is the cyclic étale Kummer realization. Multiplicativity of the descent map applied to the three actual points agrees with (1); the norm-one quotient makes the Fq numerator factors cancel exactly up to cubes. The relative ratio has valuations \((-1,+1)\) at the two selected conjugate-type poles, whereas \(S_P\) has \((-1,-1)\) and \(S_{P'}\) has \((0,0)\). It cannot be in the span of their two geometric cubic classes and therefore survives on the compositum. This excludes every nontrivial \(3\)-primary character as well.

All geometric covers just used represent the **same actual** evaluations over \(\mathbb F_q\): on the live affine chart every original Q has exactly one rational lift to each cover because the cube map is bijective at inert q. The group homomorphism, not a local jet, is the same at the lifted point. Thus Weil on the complete bounded-genus compositum gives \(O(\sqrt q)\) off-diagonal row Gram, with \(O(1)\) exceptions per row. By Schur this gives
\[
 \left\|\big(\psi(Z(P,Q))\big)_{P\in \mathcal E_a(\mathbb F_q),\,Q\in\mathcal E_b(\mathbb F_q)}\right\|_{\rm op}
                              \ll q^{3/4}                       \tag{5}
\]
on the stated charts, uniformly for all nonprincipal \(\psi\). Natural unit holes have bounded row/column degree and are included. The low-order fresh hole can also be deleted: \(E_1(\mathbb F_q)\) is cyclic (its first invariant divides \(\gcd(q-1,q+1)=2\), but there is only one nonzero rational 2-torsion point by the cube bijection). There are consequently \(q^{1/3+o(1)}\) points of order at most \(q^{1/3}\). The literal \(Z(P,Q)\) is a nonconstant map of bounded degree on \(\mathcal C_P\) (otherwise the deck would fix the nonconstant R), so the number of Q hitting these points is \(q^{1/3+o(1)}\) per P, and conversely by symmetry because the reciprocal Q gates were imposed. Such a Schur deletion is smaller than (5). It is not a declaration that arbitrary old live and jet masks can be inserted into a completed circle Fourier estimate.

For example, after fixing \(t\bmod q=\tau\ne0\), the direct sum of the field blocks \(a\mapsto b=a-\tau\) still has norm \(O(q^{3/4})\). Moving the **exact** old t into the circle Fourier variable \(\alpha\) and then summing such \(\tau\)'s crudely yields \(q^{5/2}E_{\text{same raw q}}\), where the genuine latter energy is the second moment over exact lag of physical transitions whose two raw edge vectors coincide modulo q. This just uses the autocorrelation of the \(\ell^2\) norms grouped by field score a, Cauchy over at most q a's, and integrating \((\sum_a \|\cdot\|_2^2)^2\). The available divisor average only pays its true off-diagonal part as \(E/q\) and its exact diagonal as \(Lm^2\); that does not compensate \(q^{5/2}\). For the genuine same-group q=4931 witness from the three-bank source, the two old rational jet residues at q are \(2158\) and \(581\), not equal. Thus neither (5) nor the local equality supplies a lossless congruence transport to that old jet.

[Exact regression](../experiments/check_support_native_vieta_order_three.js) checks the global factorization and fresh character formula on actual raw transitions at 104 live inert cases. On the same literal full-order fresh coincidence of the hostile affine witness, the common order-three descent value is nontrivial. The program also enumerates completed finite-field relative frequencies in small inert fields. This is not a modulus-name saving or a main-proof claim.
