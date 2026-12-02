# Actual small switched class on a fan curve: a two-sheeted degree saving

This strengthens the [B10 large-gcd inverse](support-b10-fan-squareclass-large-gcd-inverse.md) at the remaining geometric carrier. It bounds all actual pairs *entering* a nonlinear projected curve, even from base rows not on that curve. It is not an assertion that all remaining curves have large degree, nor a count for the uncharged arithmetic residue cells.

## 1. The same physical gaps give a geometrically nontrivial double cover

Fix a genuine top/hub fan with \(F\) actual moving rows and one genuine lower column, so the literal data have
\[
   f(x)-f(y)-\varepsilon f(z)=C_0 .
\]
Here \(C_0\) is fixed by this top/hub. Let \(C\) be a geometrically irreducible affine space curve of degree \(e\) in this exact score surface, carrying actual fan rows. Its \((x,y)\)-projection is an irreducible plane curve \(Q\) (constant-coordinate projections have only divisor-many actual rows and are irrelevant). Fix a base row with two actual integer coordinates \((s,t)\), whether or not it lies on \(C\). The signed class of the two true switched gaps is the signed class of \((x-s)(t-y)\). This is the same product after reversing both orientations.

**Nonlinear projection.** Except at a bounded number of \(s\)- or \(t\)-values, the function \((x-s)(t-y)\) is not a square in \(\overline{\mathbb Q}(C)\).

* If \(\deg_Y Q\ge2\), choose \(s\) outside the finite exceptional leading-coefficient, discriminant and branch values of the map \(x\) on the normalization of \(C\). These are bounded solely by the degree (the covers have bounded degree and the genus is bounded by a plane projection). The fibre \(Q(s,Y)\) has at least two distinct finite values \(y\), so one is not \(t\). At a lift on \(C\), \(x-s\) has a simple zero and \(y\) is finite and different from \(t\). Such a lift exists: the projection of each component is finite and dominant over the affine \(Q\), using the monic exact cubic equation in \(z\). This is an odd valuation. If \(\deg_X Q\ge2\), swap \(x,y\) and argue identically.
* The only remaining nonlinear case is an irreducible bilinear \(Q\), so \(y=(a x+b)/(c x+d)\) with \(c\ne0\) and \(ad-bc\ne0\). The pole of \(x\) and the pole of \(y\) on the rational normalization of \(Q\) are distinct and simple. Apart from the two virtual base values that cancel one of those poles, \((x-s)(t-y)\) has simple poles there. They remain simple at lifts to \(C\): at either base pole \(\tau=0\) the right side of the exact equation for \(z^3+\kappa z\) has pole exactly three, since only one of \(x,y\) has a pole. Multiplying by \(\tau^3\), the equation for \(\tau z\) has nonzero constant specialization and three distinct cube roots over the algebraic closure. Thus the cubic and every component are unramified over that place, and the odd pole persists.
* If \(Q\) is a nonvertical, nonhorizontal affine line, the same simple-zero argument works for base \((s,t)\) **off that line**, again outside finitely many branch values. For base points on the line the product is a fixed scalar times a square, so there is a genuine same-line exception. The literal line lift is a plane cubic or smaller. One cannot claim the nonsquare step for these on-line anchors.

Each excluded \(s\) or \(t\) has only divisor-many actual base rows by the fixed fan's literal slot bound. The argument allows arbitrary algebraic closures and singular images: branch and parity claims refer to the actual normalized component.

## 2. Fixed actual signed class doubles the affine degree

For any supplied nonzero signed squarefree integer \(D\), the true constraint on a pair is
\[
             D w^2=(x-s)(t-y),\qquad w\in\mathbb Z,\quad |w|\ll_P M .
\]
The height follows from the two true physical gaps. At a nonsquare base this is a geometrically integral two-sheeted curve \(\widetilde C\): over the function field it is irreducible, and adjoining a root of the monic quadratic over the affine coordinate ring is torsion-free and embeds in that extension. It has degree \(2e\). For the lower bound lift a generic affine hyperplane of the three original coordinates, intersecting \(C\) in \(e\) affine, unramified points. Its inverse image has \(2e\) points and is still a hyperplane section of \(\widetilde C\). For the upper bound intersect the degree-\(e\) cylinder over \(C\) with the displayed quadric and use Bézout. No height of an unknown normalization is required.

For a rational source component \(C\), the [uniform affine integral-curve theorem of Paredes--Sasyk, Theorem 1.9](https://arxiv.org/pdf/2101.12174) therefore gives
\[
  O_e(M^{1/(2e)}\log(2M))
\]
actual target triples for each actual base and label. The other actual lower column then costs only \(M^{o(1)}\) at its now prescribed \(z\). A geometric component that is not defined over \(\mathbb Q\) has only \(O_e(1)\) rational points by intersection with a distinct conjugate, so it gives no exception. Thus for arbitrary base-dependent lists of at most \(J\) integer classes, the raw number of true ordered pairs entering this fixed nonlinear component from all \(F\) base rows is
\[
          \ll M^{o(1)}\bigl(F J M^{1/(2e)}+F\bigr).           \tag{1}
\]
For a true affine line projection the same bound holds for the off-line base rows, with all actual on-line interactions explicitly excepted. No assumption that the row at the other endpoint of a marked edge lies on the same curve is needed in (1).

## 3. Removing high-degree carriers without assuming they contain the marked pairs

For one fixed fan, take a *symmetric* set of flagged pairs (or both orientations) on which the exact switched class has \(|D|\le F^\theta\), \(0\le\theta<1\), and the actual squarefree gcd of the two cross gaps is at least \(F^\eta\). The latter follows from [the adaptive physical class cut](support-b10-fan-squareclass-large-gcd-inverse.md#2-fully-base-row-adaptive-physical-class-escape) at a suitable fixed slack. Assume \(F\ge M^\nu\) and at least \(F^{2-\epsilon_0}\) actual flagged pairs, allowing fixed constants. Choose a fixed \(\kappa>0\) with \(\theta+\kappa<1\). A nonlinear projected component with
\[
      \theta+\frac{1}{2e\nu}\le 1-\kappa
\]
has at most \(F^{2-\kappa+o(1)}\) flagged pairs incident to it, by (1). Symmetry permits either orientation when removing its vertices. This is the point of the base-versus-curve estimate, rather than an unjustified density assertion inside a discovered curve.

Apply the large-gcd inverse repeatedly, stopping if an arithmetic residue carrier or a remaining nonpayable component is found. As long as at least a fixed fraction of the flagged pairs remain, the number of rows \(F'\) is \(\gg F^{1-\epsilon_0/2}\), hence \(F'\ge M^{\nu/2}\), and the retained density is \(\gg (F')^{-2\epsilon_0}\). The same \(F^\eta\) bound implies the needed \((F')^\eta\) bound on the actual gcd. Use fixed degree from the earlier inverse with \(\nu/2,\eta\), choose its \(\rho>0\) sufficiently smaller than \(\kappa\), then \(\epsilon_0\) smaller than its density exponent and with \(\rho+3\epsilon_0/2<\kappa\). In its algebraic output a bounded-degree component has at least \(F^{1-\rho-\epsilon_0/2-o(1)}\) actual rows. Each payable removal discards that many rows. There are at most \(F^{\rho+\epsilon_0/2+o(1)}\) such removals; their whole pair loss is \(F^{2-\kappa+\rho+\epsilon_0/2+o(1)}=o(F^{2-\epsilon_0})\). Hence one cannot continue using only paid carriers. On the same literal fan the options are now:

* an actual arithmetic residue outcome of the earlier inverse (possibly on its same-root subfan);
* a thick degree-\(\le3\) actual carrier with affine-line lower projection, whose internal line pairs were deliberately not charged;
* a thick nonlinear component with \(e<1/[2\nu(1-\theta-\kappa)]\), using an arbitrarily small fixed slack at the threshold.

This is a genuinely stronger range than applying the unsquared bound \(M^{1/e}\) to each detected component. It still leaves low positive genus and actual arithmetic cells at the original target exponents.

The [same original-record geometric prunes](support-b10-fan-squareclass-large-gcd-inverse.md#5-which-curve-branches-can-already-be-paid-on-the-original-paths) may be applied first. The [ramified one-place elliptic global cut](ramified-one-place-elliptic-global-cut.md) transfers in exactly the same true \(U\) budget: the signed ternary triple belongs to \(a-c=b_i-v_i\), and the additional true block costs \(\le 2U\). Finite singular ternary levels also cost \(U n^5M^{o(1)}\) by choosing two genuine triple slots and completing the third. In the surviving branches no uniform subpower integral-point estimate on arbitrary low-genus curves has been assumed.

## 4. Two fixed internal lower gaps are already payable

If both lower columns of a fixed true fan have fixed actual internal gaps \(g_1,g_2\ne0\), the exact horizontal score \(\ell=v_1-v_2\ne0\) gives
\[
 3(g_1m_1^2-g_2m_2^2)
 =4\ell-g_1^3+g_2^3-4\kappa(g_1-g_2),
\]
where \(m_i=x_i+y_i\). Nonzero right side gives just divisor-many actual rows: the uniform binary norm fixes both centers, then \(z\) satisfies a fixed cubic. At zero right side, both centers vanish (one possible row), or they are proportional with at most two choices of rational slope through actual points. Each proportional class puts all four true lower roots on an actual affine line at the fixed horizontal level; the [already paid preoriented line transfer](support-max-level-two-moving-line-transfer.md) applies at the same hard path budget. Hence a power-size real two-constant-internal-gap fan does not survive. A single internal fixed-gap column is not covered; the raw explicit counterfamily uses precisely one.

In addition, the actual top need not lie on a detected lower line. If a lower chord has the **same signed gap** as its top chord, a retained vertical good mark \(q\mid u\) would imply equality of the squared centers modulo \(q\): both gaps are the same unit by root injectivity, and \(q\nmid 6\) after finite-prime deletion. Equal or opposite centers with equal gaps give equal or opposite/swapped endpoints modulo \(q\), violating the actual signed root-score injectivity. This prunes the top-sharing line only, not a different constant gap or an unrelated affine line.

[Regression](../experiments/check_support_b10_fan_squareclass_inverse.js) confirms one simple zero of the actual Mahler column's product (despite a distinct double-zero at the actual base row), the opposite case in the genuine constant-gap line, and the exact normalized same-gap implication. These algebra tests do not claim small-\(D\) control on the remaining positive-genus curve patches.
