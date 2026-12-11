# General-position native side readings on one actual eight-root Gram

**Scope.** This is a positive-counting result on a genuine subset of original cubic octets, not the unrestricted eighth-moment upper bound. It supplies a fixed finite set of real prime labels on independent physical score-gap linear forms, plus one genuine horizontal lag. The extra side forms are not all four-root recuts and do not give arbitrarily high algebraic dimension. A late list of prime labels is not an early prediction.

## 1. Literal nonnegative Gram and the true eight roots

Let \(A\) be a polynomial-height alphabet of \(n\) actual integers for a fixed integral cubic \(f\), ratio-extremal for \(T_8(C)/|C|^5\) over its actual subsets. Assume \(T=T_8(A)\ge n^{5+\delta}\), \(0<\delta<1\). Throughout \(L=n^{o(1)}\); the number \(k\) of side tests is fixed, not growing with \(n\). Put \(F_C(\theta)=\sum_{x\in C}e(\theta f(x))\).

Use a square of four physical positions \(j=1,2,3,4\), with two positive and two negative signs \(\epsilon_j\). The two shores are \(X=(x_j)\), \(Y=(y_j)\), and their exact equality is
\[
 t=\sum_j\epsilon_j f(x_j)=\sum_j\epsilon_j f(y_j).
\]
Write \(h_j=\epsilon_j(f(x_j)-f(y_j))\), so \(\sum_j h_j=0\). For fixed distinct integers \(s_i\ge2\), \(1\le i\le k\), choose \(\lambda_i=(1,s_i,s_i^2,0)\), and set \(b_i=\lambda_i\cdot h\). These are actual raw score readings, not residue variables. On the three-dimensional side space \(\sum h_j=0\), all single forms have distinct coefficients, any three are independent, and the intersection of two zero forms is a line with every coordinate nonzero. Indeed for \(s,u\) its vector is
\[
       (su,-(s+u),1,-(s-1)(u-1)).
\]

Let \(p\) range in a genuine positive polynomial-scale prime bank \(p\asymp P\); each \(q_i\asymp Q_i\) is in a genuine disjoint ordinary prime bank. Banks of the same scale can be chosen on disjoint constant-factor dyads. Ignore the finitely many necessary bad primes for \(f,\lambda\). For each actual tuple of prime names \(\mathbf p=(p,q_1,\ldots,q_k)\), define \(N_{\mathbf p}=p\prod_iq_i\), and
\[
 {\cal V}_{\mathbf p}(C)
  =\int_{\mathbb T}\mathbb E_{\mathbf a\bmod \mathbf q}
  \left|\mathbb E_{r\bmod p}
     \prod_{j=1}^{4} F_C\left(\theta+\frac{r}{p}
                    +\sum_i\frac{a_i\lambda_{ij}}{q_i}\right)^{[\epsilon_j]}
  \right|^2\,d\theta ,
       \qquad z^{[+]}=z,\quad z^{[-]}=\overline z .
\]
Orthogonality is literal: this is the count of original eight-root octets with \(p\mid t\), \(q_i\mid b_i\) for every \(i\). The square is nonnegative at each fixed \(\theta,\mathbf a\), so keep \(\mathbf a=0\). Its inside becomes the nonnegative average of \(|F_C(\theta+r/p)|^4\). Expand the square, retain only \(r=r'\), and integrate. Therefore each prime tuple individually gives
\[
          {\cal V}_{\mathbf p}(C)\ \ge\ T_8(C)/N_{\mathbf p}.
\]
This does not rely on a norm-likeness assertion for the nonsymmetric multi-shore pattern.

## 2. Actual exact-zero pattern prices

All costs in this section count original raw words before any divisibility restriction. Write \(m=|C|\). For a specified tagged slot in \(D\subset C\), \(e=|D|/m\), the exact-fibre counts stated below gain a factor \(e\); finite unions give the same for at least one tag in any slot.

* An exact horizontal \(t=0\) imposes two true four-slot score zeros, costing \(Lm^4\). With one actual tag fixed, on its tagged four-slot word expose one more root, then use the finite binary divisor bound, except for the finitely many prescribed exact exceptional score targets; each such target fixes only \(O_f(1)\) choices of the exposed extra head and the binary exceptional fibre has \(O(m)\) pairs. A fixed tag costs \(Lm^3\) over the eight roots, so the tagged bound is \(Le m^4\).
* For any exact side \(b_i=0\), if all \(h_j\ne0\), choose two of the actual raw pairs, including the tag pair if applicable. The other two values of \(h_j\) are fixed by the total and \(b_i=0\): their two coefficients in \(\lambda_i\) differ. Each nonzero difference then has \(L\) completions. If exactly one \(h_j=0\), only one nonzero pair is free, the zero-score pair costs \(O(m)\), and the others are fixed nonzero differences. If two or more \(h_j=0\), the two linear constraints with distinct coefficients force all four to be zero. This last branch has \(O(m^4)\) actual repeated-score pairs, even when \(f\) is noninjective (each fixed score has at most three true roots). All three branches give \(Lm^4\), or \(Le m^4\) when requiring a tag.
* If \(t=0\) and at least two of the side readings are exactly zero, take any two such side forms. When \(h\ne0\) its vector is on the displayed line and all gaps are nonzero. One chosen raw pair fixes every gap, leaving at most \(L\) completions. When \(h=0\), take the four actual \(X\) roots with the exact horizontal zero and assign each \(y_j\) one of at most three actual matching scores. Thus the cost is \(Lm^2\), or \(Le m^2\) with a tag. This includes all cases with still more side zeros.

The \(m^4\) price for **all sides zero while the horizontal is nonzero** is real and cannot be replaced by the \(m^2\) triple self of the mutually distinct three-face setting without changing the Gram or subtracting a positive diagonal. Set \(y_j=x_j\) for every \(j\), so all side readings vanish. The \(p\)-divided horizontal count on these words is the second moment of the actual two-score sum per residue, hence \(\ge m^4/p\) by Cauchy. Its exact zero contribution is at most \(Lm^2\). Thus whenever \(p\ll m^2/L\) by a power, the \(\ge m^4/(2p)\) remaining words have real nonzero horizontal lag; weighted by \(N_{\mathbf p}\) they contribute \(\gg(\prod_i Q_i)m^4\) to this exact-zero pattern. They are not proper and are not part of the final tag output.

Let
\[
    Q_*=\prod_i Q_i,\qquad N=P Q_*,\qquad D_*=\max(Q_*,P\max_i Q_i).
\]
On a dense subset \(\Pi\) of the Cartesian tuple bank, let \(J(C)=\mathbb E_{\mathbf p\in\Pi}N_{\mathbf p}{\cal V}_{\mathbf p}(C)\). Any fixed nonzero genuine marker integer is of polynomial height and has at most a bounded number of prime names in its bank. Thus averaging each prime for a nonzero marker cancels its scale, up to \(L\); a zero marker is charged only its own scale. Dense thinning changes the upper by at most a constant. The exact pattern bounds above give
\[
             T_8(C)\le J(C)\le L(T_8(C)+D_*m^4+N m^2).
\]
For a specified tag the contributions from any exact-zero pattern collectively have weighted count \(\ll L e(D_*m^4+N m^2)\). This bookkeeping uses independent **banks**, not independence of the marker values, which are all computed from the same actual octet.

## 3. One true common alphabet, even single-atom tags

Assume the fixed power margins \(D_*\le n^{1+\delta-\zeta}\), \(N\le n^{3+\delta-\zeta}\) for some \(\zeta>0\). By Markov the full bank has a dense subset \(\Pi\) on which each \(N_{\mathbf p}{\cal V}_{\mathbf p}(A)\le LT\); fix it before optimization. Choose small fixed \(\kappa,\eta>0\) relative to \(\zeta\), and optimize only over true \(C\subset A\) with \(|C|\ge n^{1-\kappa}\), maximizing
\[
 \frac{J(C)}{u^{5-\eta}+\rho\,u^{4+\eta}},
 \qquad u=|C|/n,\qquad
 \rho=n^{4\kappa+2\eta}(D_*n^4+N n^2)/T=o(1).
\]
On the permitted sizes \(u^{-2-\eta}\le n^{(2+\eta)\kappa}\). Hence the two self terms are \(o(T\rho u^{4+\eta})\) uniformly, even for the smallest permitted set. The original ratio-extremality of \(A\) then forces the optimizer \(B\) to have \(m=|B|\ge n/L\) and \(T_8(B)\ge T/L\), by comparison with \(C=A\). It is interior for deletion of any power-small actual tag set.

For definiteness let \(D\subset B\) consist of actual nonzero-score roots, \(1/m\le e=|D|/m\le n^{-\kappa/2}\). The logarithmic derivative in \(u\) of the denominator is at least \(4+\eta\) (take \(\eta<1/2\)). Since \(B\setminus D\) is allowed, its deletion loses \(\gg eJ(B)\). The contribution of the deleted words with an exact-zero marker is \(o(eJ(B))\) by §2. For the remaining words with at least two tag slots, each true modulus divisor weight is only \(L\) after averaging. The **original** eighth-moment Hölder bound and the original ratio of \(A\) give \(L e^{5/4}T=o(eJ(B))\) for these words. Here \(T_8(D)\le (|D|/n)^5T\). This is why no nonsymmetric mixed norm, and no admissibility of \(D\) for the truncated optimizer, is needed. There is no fixed-density assertion.

Finally remove original improper exactly-one words: with every marked integer nonzero, they are also charged only \(L\) times their true original count. Use the [tag-specific proper ledger](support-exact-singleton-closure-and-native-difference-marks.md#1-each-nonzero-tag-has-many-true-proper-singleton-witnesses). It remains valid on \(B\) with the subpower loss \(T(A)/T(B)\), at the singleton endpoint \(e=1/m\). Thus some fraction \(\gg e/L\) of the actual prime tuples, using the original cap on \(\Pi\), each supply
\[
  \gg \frac{eT}{L N}
\]
original proper octets with exactly one \(D\)-root and **all** integer marker readings nonzero, jointly divisible by their respective actual primes. The one true \(B\) works for every such \(D\), in particular every individual nonzero-score root. Slot selection in this assertion is only by pigeonhole if desired: the displayed generic markings need not be symmetric under a preassigned physical tag position.

## 4. Fixed-k height and receiver scopes

For any fixed \(\delta>0\), choose \(k\) large but fixed, and small fixed \(\zeta_1>0\). For example take
\[
     Q_i=n^{(1+\delta)/k-\zeta_1},\qquad
     P=n^{(1+\delta)(1-1/k)-\zeta_1}.
\]
Then \(D_*\ll n^{1+\delta-\zeta_1}\) and \(N\ll n^{3+\delta-\zeta_1}\). For sufficiently large fixed \(k=k(\delta)\) with slack, \(P\) is superlinear, and \(N=n^{(2-1/k)(1+\delta)-(k+1)\zeta_1}\) exceeds \(n^2\) by a power. This works for every fixed positive \(\delta\), not for a vanishing \(\delta\) with uncontrolled \(k\).

In one of these **same** marked octets leave two roots unseen, in different vertical pairs and opposite horizontal shores. Once the other six actual roots are given, the horizontal mark reads one missing root's score modulo \(p\); eliminate the second unknown via the original exact conservation equation, and each side mark reads that same score modulo \(q_i\) because their two coefficients in \(\lambda_i\) differ. Hence all labels together determine one true score residue modulo the whole \(N_{\mathbf p}\). There are at most \(3^{k+1}\) compatible raw residue lifts by the fixed-degree polynomial root bound and CRT. At \(M\asymp n^2<N_{\mathbf p}/2\) each possible raw residue gives at most one true integer root, and the exact score equality then reads the mate up to the fixed cubic multiplicity. This is a genuine simultaneous overheight residue reading, not a stronger cardinality bound than the alternative binary division when six actual roots are already given.

With only five anchors, the three hidden roots need not all be singled out by the same linear forms. The generic markings usually give different affine linear constraints on two hidden scores after exact conservation, modulo different late names. No low-cost menu of those prime names or unconditional five-anchor global count is asserted.


## 5. Rank-two variant: actual five-anchor overheight raw decoding

The general-position shapes of §4 do not automatically read the same missing raw score from five anchors. A rank-two design does. Take physical signs \(\epsilon=(+,+,-,-)\) and the deliberately repeated-coefficient side forms
\[
       \lambda_s=(1,s,s,0),\qquad
       b_s=(1-s)h_0-s h_3
\]
with zero-based positions \(0,1,2,3\) and distinct fixed \(s\ge2\), by \(\sum h_j=0\). Use exactly the same genuine nonnegative Gram of §1. Its diagonal lower and literal integer divisibility readings are unchanged.

Here are the altered real zero costs. For one exact \(b_s=0\), choose two nonzero pair gaps freely when all four are nonzero—include the tagged pair if needed, and leave two coefficients distinct to solve. With exactly three nonzero gaps, their coefficients must all differ: if the repeated pair of coefficients were among the three, the remaining singleton coefficient would force its nonzero gap to vanish by the total. In the all-distinct case one free nonzero pair and the zero-score pair give \(\ll Lm^3\). With exactly two nonzero gaps, they must be the equal-coefficient columns \(1,2\); one actual pair is free up to \(m^2\), the other is solved, and the two zero-gap pairs give \(m^2\). All-zeros still gives \(m^4\). Throughout a specified tag gains \(e\), choosing its physical pair as one of the free pairs, or in the zero-gap case first choosing its actual head. This verifies the same \(Lm^4\), \(Le m^4\) single-side bound even with the repeated coefficient.

If at least two \(b_s\)'s are exactly zero, subtract the two independent equations: \(h=(0,a,-a,0)\). With \(a\ne0\), choose one of the two actual nonzero-gap pairs in \(m^2\) ways and read the other in \(L\) ways. If also \(t=0\), the two equal-score pairs in columns \(0,3\) have their horizontal true scores constrained by a single prescribed binary equation, hence at most \(Lm\) choices including the fixed-target exception. If the tag is on a nonzero-gap pair, choose that pair first for the \(e\) gain; if on a zero-gap pair, choose the tag-containing actual raw root and then read the other pair's score, with \(O_f(1)\) fibres. This gives \(\ll Lm^3\), or \(Le m^3\) with a tag. If \(a=0\) and \(t=0\), all four pairs are score-equal and the horizontal zero costs \(Lm^2\) as before. Thus
\[
        T_8(C)\le J(C)\le L\{T_8(C)+D_*m^4+N m^3\},
\]
with the corresponding \(e\) factor on any specified tag in the zero types. The identical truncated optimizer proof works if \(D_*<n^{1+\delta-\zeta}\), \(N<n^{2+\delta-\zeta}\): use \(\rho=n^{4\kappa+2\eta}(D_*n^4+N n^3)/T\). The \(N m^3\) self exponent is materially different from §2, and is not silently replaced by \(N m^2\).

For a simple instance \(P=n^{1+\delta/4}\), \(Q_*=n^{1+\delta/4}\) and comparable \(Q_i=n^{(1+\delta/4)/k}\) for fixed \(k\) sufficiently large depending on \(\delta\) give a power margin in both inequalities, and \(N=n^{2+\delta/2}\). At critical \(M\asymp n^2\) the full actual conductor exceeds the raw diameter by a power.

Now expose exactly five actual roots by hiding \(x_0,y_1,y_2\) in this **same** marked octet. The horizontal congruence reads \(f(x_0)\) modulo the supplied actual \(p\). In every \(b_s=(1-s)h_0-s h_3\), \(h_3\) and the other head of \(h_0\) are already physical and known. The coefficient \(1-s\) is a unit outside fixed small primes, so each side congruence reads the same \(f(x_0)\) modulo its genuine \(q_s\). CRT reads a score modulo the full overheight modulus; the at most \(3^{k+1}\) raw CRT residues each give at most one \(x_0\) of the given height. The two remaining holes have opposite original signs, so their exact prescribed binary score difference is nonzero on a proper octet and has \(L\) actual completions. Thus the *known-label* five-anchor receiver has genuine subpower output in a population for which the joint markers are positively forced for every individual nonzero-score tag on one true large \(B\). The physical tag need not occupy a preassigned missing slot. One may approach the larger modulus \(n^{2+\delta}\) with a fixed power margin by taking \(P=Q_*=n^{1+\delta/2-\varepsilon}\) and a sufficiently large fixed \(k\) for the individual \(Q_i\)'s.

This does not pay the label names. In particular a nonzero \(h_3\) only implies that primes dividing two side integers must divide an early integer proportional to \((s-s')h_3\), whereas the forced q-primes lie in disjoint named banks and divide different integers, so this common-factor fact does not pre-enumerate them. The height argument is also **raw**, not a claim that the whole cubic score is uniquely known modulo a number \(O(n^{2+\delta/2})\) below the full cubic-score height.

## 6. Four true anchors and two modular difference readings

There is a separate four-anchor interpretation, but its two readouts are only modular. Take the same physical signs \((+,+,-,-)\), hide \(x_0,x_1,y_2,y_3\), and use side form \((1,-1,0,0)\) for an ordinary bank of total modulus \(H_U\) and side form \((0,0,1,-1)\) for a disjoint ordinary bank of total modulus \(H_V\). The four actual known roots read
\[
          U=f(x_0)-f(x_1)\pmod{H_U},\qquad
          V=f(y_2)-f(y_3)\pmod{H_V}
\]
from the supplied names, and the horizontal \(p\) reads the sum \(f(x_0)+f(x_1)\) modulo \(p\). The two true differences are on genuinely disjoint raw pairs and independent as linear score forms after the original exact conservation. An exact side zero imposes \(h_0=h_1\) or \(h_2=h_3\), with \(Lm^4\) and tagged \(Le m^4\) by the same two-free-pair enumeration. All both-side exact patterns with \(t=0\) impose \(h=(r,r,-r,-r)\), costing \(Lm^2\), and tagged \(Le m^2\). Thus this shape has the §3 type budget with \(D_*=\max(H_UH_V,P H_U,P H_V)\), \(N=P H_UH_V\). There is no actual exact pair of difference values supplied, and combining \(p,H_U,H_V\) into a single modulus for either side is not legitimate.


## 7. A positive-domain pure-cubic obstruction to a bare five-head bound

This is an obstruction to treating five true anchors alone as a short list. It is **not** a marked-prime counterexample, does not supply any overheight conductor, and does not purport to have \(T>n^{5+\delta}\).

For every integer \(u\),
\[
  (1+6u^3)^3+(1-6u^3)^3+(-6u^2)^3=2.
\]
Thus in the hidden slots of §5 put \(x_0=6u^2,\ y_1=6u^3+1,\ y_2=6u^3-1\), all positive for \(u\ge1\). Their original signed score is \(-2\). Fix the other five actual positive roots in order \((x_1,x_2,x_3,y_0,y_3)=(49,47,18,20,2)\). Their signs are \((+,-,-,-,+)\); their true subtotal is \(2\), since \(49^3-47^3-24^3=2\) and \(24^3+2^3=18^3+20^3\). Anchor positive-subset sums are \(8,117649,117657\). The three negatives total \(117655\), and each nonfull negative subset is at most \(111823\); their least nonzero subtotal is \(5832\). Therefore no nonempty actual anchor subset has zero signed score. Nor can a proper subset have subtotal \(2\), because its nonempty complement would have subtotal zero.

For \(u\) sufficiently large, every proper nonempty subset of the three hidden slots has signed score of magnitude larger than the total absolute anchor scores. This follows from the displayed three cubic polynomials directly; in the only cancelling pair of leading \(u^9\) terms, the true magnitude is \(216u^6+2\). Thus no genuine proper mixed subset vanishes, all eight actual raw roots are distinct, and the complete original signed score is zero. If desired one may instead use the original five values \(49,47,12,16,-20\) with all raw values shifted by \(21\) and fixed \(f(x)=(x-21)^3\); then all roots are likewise in the required positive raw domain. The first version already meets that domain for the pure cubic \(f(x)=x^3\).

Take actual integers \(u\) in \([c n^{2/3},2c n^{2/3}]\) for any fixed small \(c>0\), and include their three raw families and the five anchors in one alphabet of exactly \(n\) roots, padding in the same positive height range if needed. Its maximum raw size is \(M\asymp n^2\). The first hidden root \(6u^2\) is strictly increasing, so this **one fixed true five-head prefix has \(\gg n^{2/3}\) distinct proper true completions at critical height**. This rules out any unconditional subpower bare prefix cap, and a bare \(n^\delta\) list cap for \(\delta<2/3\). The rank-two matching-prime receiver conditions on a real tuple of late labels and is not contradicted by the unmarked construction. The hidden mates have \(|y_1-y_2|=2\), so the construction is removed by a genuine near-root-pair cull; it is not an obstruction to a stronger excess-regularity hypothesis.

## 8. Verified finite arithmetic checks

[GitHub Actions 48814317585](https://github.com/Su-long-ai/math/actions/runs/48814317585), at source 5942c5af8e1989880004da4faded755d385551a3, verified two independent exact general-position counts equaling \(9075\), including \(4968\) true nonzero-horizontal all-side-zero self words. The selected all-nonzero proper ledger has 60 physical tuples, including 12 exactly-one tag words and 12 six-head actual CRT reconstructions. The same run independently tested the earlier balanced cube's distinct exact face constraints. [GitHub Actions 48815040390](https://github.com/Su-long-ai/math/actions/runs/48815040390), at source c60842cddff81435cfd71b94cadc1c1414faaf28, tested the rank-two physical pattern: 66 proper all-nonzero marked tuples, 28 true singleton-tag tuples, 30 five-head receivers, at most three raw modular lifts and two actual finishes on those receivers, and 6530 real nonzero-gap two-side-exact words with horizontal exact zero. [GitHub Actions 48815822791](https://github.com/Su-long-ai/math/actions/runs/48815822791), at source ab4507cd0ed4eea8db47b5c0a3be8de3ad5ab575, independently checked exact BigInt conservation, all proper signed subsums, positive raw domains and whole alphabet sizes for both cubic forms of §7, at (n=512,1728,4096). It gives 16, 36 and 64 distinct proper completions at a single fixed prefix in each form. These are physical finite regressions, not asymptotic excess examples.
