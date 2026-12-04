# A literal head-score factor: squareclass prediction after one physical target head

This is an exact scalar receiver on the original records and a same-strength *auxiliary* random-quadratic upper, without fixing a native conductor. It applies to a genuine factor of the original \(\varphi\) checkerboard, **not** to an arbitrary independent label. It does not assert that the squareclass of this factor is the squareclass of the full checkerboard.

Let \(f(z)=z^3+\kappa z\). Write the upper and lower true chords of a record as \(E=((x,y),(u,v))\) at exact \(t=f(x)-f(y)-f(u)+f(v)\ne0\), and put \(P_E=f(x),Q_E=f(u)\). Work on the true live chart where the named head-score differences are nonzero, and where each pair of residual tails has nonzero score difference (in particular, the all-private injective tail suffices). Given the two **actual** target heads \(x_F,u_F\), the rest of \(F\) is read up to \(L=M^{o(1)}\) possibilities: \(f(y_F)-f(v_F)=P_F-Q_F-t\ne0\). Any original divisor tags cost \(L\). Define
\[
  C(E,F)=\frac{(P_E-P_F)(Q_E-Q_F)}
                   {(P_E-Q_E)(P_F-Q_F)} .
\]
This is precisely the checkerboard of the head-score prefactor \(f(c_{\rm head})-f(e_{\rm head})\) in the actual \(\varphi(e,c)\). As an additional exact check, reverse **both endpoints of every one of the four chords**, denoting reversed records by \(E^-,F^-\) (their common level is \(-t\)). The two numerator/denominator secant factors \(N,D\) each change sign, so their ratio does not change. On the both-orientations live chart,
\[
       V(E,F)/V(E^-,F^-)=C(E,F)/C(E^-,F^-).
\]
No assertion of independence of the head and tail factors is made.

### A squareclass forecast after one target head costs only divisor multiplicity

Let \([w]\) denote the signed class of \(w\ne0\) in \(\mathbb Q^\times/\mathbb Q^{\times2}\). Fix \(E\) and the actual first target head \(x_F\). One prescribed squareclass of \(C(E,F)\) allows at most \(L\) true targets, excluding finitely many exceptional source heads as below. The prescription may depend arbitrarily on **all of \(E\) and \(x_F\)**. Indeed, ignoring configurations with identical exposed head scores (\(Q_E=P_F\)), the condition fixes the class of \((Q_E-f(u_F))/(P_F-f(u_F))\). For integers \(D_1,D_2\) of this form, \(\gcd(D_1,D_2)\mid Q_E-P_F\ne0\). Hence every prime occurring to odd order in \(D_1\) divides either the fixed squarefree representative of \(D_1/D_2\) or the fixed head-score difference. A nonempty prescribed class always admits a representative of polynomial height, by taking one actual successful record in this same slice. There are only \(L\) possible signed squarefree classes of \(D_1\). For any such representative \(s\), \(s(f(u)-f(u_F))\) is a square. The [actual rational two-torsion receiver](original-one-key-opposite-affine-and-rectangle-anticoncentration.md#1-the-missing-physical-payoff-for-two-different-geometric-carriers) using [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) gives at most \(L\) choices of \(u_F\) at this fixed ordinary \(u\). The two true tails are then paid as above. If \(Q_E=P_F\) (excluded on the private chart), allow the finitely many such \(x_F\) separately at \(Ln\) per \(E\). If \(4\kappa^3+27f(u)^2=0\), there are only \(O(1)\) such raw heads globally; their rows number \(Ln\) per nonzero level by choosing the actual lower mate and lifting the exact upper score.

More importantly, fix **two** whole reference records \(E_0,E_1\) with \(Q_0\ne Q_1\) and at least one nonsingular lower head. Even after additionally exposing \(x_F\), any prescribed class of
\[
                        C(E_1,F)/C(E_0,F)
\]
has only \(L\) actual target completions on the live chart. The target vertical cancels *exactly*. The unknown factor is \((Q_1-f(u_F))/(Q_0-f(u_F))\); its numerator and denominator have gcd dividing the fixed nonzero \(Q_1-Q_0\), regardless of \(F\). Use whichever nonsingular anchor is present. On a roster of \(U\) true records, for a fixed \(E_0\) at most \(Ln\) comparison rows have \(Q_0=Q_1\) (including multiple roots of a fixed cubic score), and at most \(Ln\) rows have any exceptional lower head. Thus one prescribed class after an entire reference row costs \(Ln\) targets apart from the separately payable exceptional rows, and the relative version holds uniformly with the same fixed-root loss.

### Exact-rational quadratic harmonic upper

For every rational prime in the finite factorizations of the literal head-score words, and for sign, choose an independent uniform sign. Extend multiplicatively to a character \(\varepsilon\) of the resulting rational squareclass group. This is **not** a fixed quadratic character at an old \(p\mid t\). Let \(K(E,F)\) have entries \(w(E,F)\varepsilon(C(E,F))\) on the live physical chart, with \(|w|\le1\) static and arbitrary (it can include the old native *full* additive–Mellin phase at any fixed prior mode). For an original roster of size \(U\),
\[
                 \mathbb E_{\varepsilon}\|K\|_{S_4}^4 \ll L n U^3 .
\]
Indeed the surviving reference-target rectangles require the relative pure-head squareclasses at \(F,F'\) to agree. For each good reference pair and \(F'\), the preceding receiver gives \(Ln\) choices of \(F\), including its \(n\) possible upper heads. Bad reference pairs cost \(LnU\) times the trivial \(U^2\). The proof permits static masks on any individual pairs of actual records, and on dyadic product weights the Schatten argument carries their original weights. By Jensen the expected full-row/column-gauged cut norm is \(\ll L U^2(n/U)^{1/4}\). On an unweighted or uniformly upper-bounded roster family with \(\sum U\le Ln^4,\ S_0=\sum U^2\), the global bound is \(L S_0(n^5/S_0)^{1/4}\), by interpolation as for the old native operator. A single system of quadratic signs is used on *all* rosters. The estimate does not rely on statistical independence of different levels.

**Limit.** If only \(V\) itself or its squareclass is supplied, \(N/D\) on the four edges is an unknown coupled factor. The argument does not replace its character by a static weight depending on the very same newly sampled signs, or multiply an unrelated encoding into a support receipt. Likewise a class for the reversed quotient does not give a class for the head part without paying the tail part. A positive-to-signed comparison or an original-source budget for the missing factor remains open.

[Exact checks](../experiments/original-headscore-squareclass.js): 12 both-orientations recuts of actual \(t=-43992485\) data using full \(\varphi\) rather than just its head factor, 556 physical gcd/torsion checks, and 24 fully private twelve-root relative-quotient identities.