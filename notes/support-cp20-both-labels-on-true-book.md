# Both original CP20 labels differ on a positive fraction of true old words

**Result on a genuine synchronized CRT book, with a legal static port rule chosen before forming the operator.** After a constant-size role split one can keep \(\gg K^4\) actual common-boundary words with distinct centres and with **both** the literal \(H\ne0\) and the literal \(V\ne1\). Their genuine reciprocal-row weight is \(\gg K^4G^{-8}\). The role rule may differ from a previously frozen lexicographic rule: this theorem constructs a new valid realization of the *same record book*, not a retagging of a previously selected spectral witness. The final Fourier application is to the actual off-axis word sum, not to the entire unprojected \(F-D\).

Use the [actual synchronized CRT book](https://github.com/Su-long-ai/math/blob/main/notes/integrator-crt-strip-to-clean-two-port-theta.md) at a good native prime \(q>7,\ q\equiv2\bmod3\), and one exact nonzero native level \(t\equiv0\bmod q\). Write \(K\) for its number of real leaves, in the polynomial-book regime (M^{o(1)}=o(K)), with brackets and role constants independent of (K). Use its raw- and score-injective native root dictionary, global physical root privacy, and its distinct native column pair-score residues. The latter are the positive pair sums and also the negative pair sums modulo \(q\), **not** necessarily the scores of either directed source chord. Depress the fixed cubic and divide out its leading coefficient and discard its constant for field calculations, \(f(X)=X^3+\kappa X\). This invertibly changes the native additive parameter and only a fixed source-independent scalar in a multiplicative port, so equality/nonzero tests and relative multiplicative words are unaltered. The exact integer records and \(N\)-weights are never changed.

For either source port \(c=(x,y)\) and outer chord \(d=(a,b)\), set
\[
 j=x-y,\ G=f(x)-f(y),\ A=G/j^2,\quad
 r=a-b,\ D=f(a)-f(b),\quad Q(z,w)=z^2+zw+w^2+\kappa .
\]
The literal port functions are
\[
 \zeta(c,d)=\frac{r(G-D)}{j-r},\qquad
 \theta(c,d)=
 \frac{[f(a)-f(x)] [j^2Q(a,b)-Gr]}
      {jG\,C_c(a,b)},\qquad
 C_c(a,b)=(a-x)Q(b,y)-(b-y)Q(a,x).
\]
On an endpoint-disjoint pair, the additional dead conditions are \(j=r,\ G=D,\ A=D/r^2,\ C_c=0\). We use the two original source ports with the same physical head, and the original relative signs \(H=Z(W)-Z(W')\), \(V=Q(W)/Q(W')\) of [CP20](https://github.com/Su-long-ai/math/blob/main/checkpoints/c08-joint-collision-two-port-schatten-factorization.md).

## 1. Right shore: a genuinely available old chord on almost every pair

Remove the \(O(1)\) book leaves containing a native critical root. For \(c=(x,y)\), \(C_c\) is geometrically integral. In the affine open \(a\ne x,b\ne y\) it is the fibre product of the two degree-two rational maps
\[
 R_x(a)=a+2x+\frac{f'(x)}{a-x},\qquad
 R_y(b)=b+2y+\frac{f'(y)}{b-y}.
\]
Their distinct branch-value pairs have equations \(w^2-6xw-3x^2-4\kappa=0\) and the one with \(y\). The root pairs are each simple; equality of the two pairs would give \(x=y\) from their sums. Thus the two quadratic extensions of the branch-line function field over the algebraic closure are different, and their fibre product is integral on this open. No vertical or horizontal component was missed: \(C_c(x,b)=-(b-y)f'(x)\) and \(C_c(a,y)=(a-x)f'(y)\). These cubics have common leading homogeneous term \(ab(b-a)\), and the \(a^2,b^2\) coefficients read \(y,-x\); distinct source chords give distinct curves. Bézout and Cauchy therefore bound all denominator failures across \(B\le K\) physical source chords and \(4L\le4K\) actual target chords by \(O(L+B\sqrt L)\). At most \(O(K^{3/2})\) such failures occur on either shore. In particular this did not require the stronger smoothness gate for the complete trace estimate.

For a fixed outer leaf, let \((r_i,D_i)\) denote its four real positive-to-negative chord states. No one of the three equality types \(j=r_i,\ G=D_i,\ A=D_i/r_i^2\) alone can cover all four choices. The first two statements follow from the distinct endpoint roots/scores. For the third, if all four ratios were one unit, the alternating difference of \(D_i\)'s would be zero but that of \(r_i^2\)'s is a nonzero multiple of the product of the two within-side root differences. A source on which two equality types occur has two of \(j,G,A\) in lists of at most four each. These fix \((j,G)\) up to at most two possibilities, then bind the actual head to at most two roots of \(Q(x,x-j)=G/j\). Thus all-four-dead edges, apart from the already charged bracket locus, cost \(O(1)\) centres per outer leaf. We may use the original right preference with legal fallback; undefined pairs are deleted. This gives \(O(K^{3/2})\) absent right edges between any linearly sized subsets, with no extra \(K\)-scale cost.

Split the book, independently of any mode, into disjoint physical centre, left and right banks of sizes \(\asymp K\). Some cases below retain a centre subset of fixed positive proportion. For each actual right leaf group its live centres by its chosen actual boundary head, with at most two choices. Cauchy then gives \(\gg K^3\) ordered pairs of *distinct* true centres at a common right boundary, summed over actual right leaves. All book weights below are comparable to \(G^{-4}\) per walk (here the dyadic scale \(G\), not the displayed directed score).

## 2. Four physical companions cannot all give a given pure-additive relative value

Fix two left source chords \(c,c'\) of different gaps and fix **one value** \(h\in\mathbb F_q\). The equation \(\zeta(c,d)-\zeta(c',d)=h\) is
\[
 D=\frac{G(j'-r)-G'(j-r)-h(j-r)(j'-r)/r}{j'-j}
             =\alpha+\beta r+\gamma/r .
\tag{1}
\]
Suppose all four physically available cross-sign chords of one target leaf lie on this same curve.

If \(\gamma\ne0\), the alternating sum of the reciprocal gaps is zero, since the alternating sums of the gaps and scores are zero. For roots \(a_1,a_2\) and \(b_1,b_2\), multiply by the product of all four gaps: the numerator is, up to sign, \((a_1-a_2)(b_1-b_2)(a_1+a_2-b_1-b_2)\). Hence the two true ordinary pair sums coincide. Their equal native cubic scores then force this common ordinary sum to be zero: the cubic score difference is \(-3(a_1+a_2)(a_1a_2-b_1b_2)\), and the multisets of roots are different. Thus the native pair-score column is the one corresponding to \(f(a_1)+f(a_2)=0\). By the original distinct CRT columns this accounts for at most one leaf, even if signed raw isolation was originally expressed in the untranslated variable.

If \(\gamma=0\), put \(g(X)=f(X)-\beta X\). The two positive roots have one common \(g\)-value; the two negative roots have another; their difference is \(\alpha\). If \(\alpha=0\), four distinct roots in one monic cubic fibre are impossible. The original native equal pair-score gives \(\beta d=-2\alpha\), where \(d=a_1+a_2-b_1-b_2\). Thus \(\beta,d\ne0\). A pair of distinct roots of \(g(X)=v\) whose sum is \(S\) has third root \(-S\) and \(g\)-value \(-S^3-(\kappa-\beta)S\). Applying this to the two pairs with sums \(S,S-d\), the difference of their \(g\)-values equals \(\alpha\), a genuine quadratic equation in \(S\) with leading coefficient \(-3d\). Each root of that equation fixes the two unordered pairs by their sums and their products \(S^2+\kappa-\beta,\ (S-d)^2+\kappa-\beta\). Raw injection yields \(O(1)\) actual target leaves. This proves the fixed-\(h\) conclusion in both cases. No conclusion that the common value cannot vary over other leaves is used.

## 3. Actual left selection and the two one-axis tests

Fix a sufficiently small absolute \(\epsilon>0\). Consider \(j,G,A\) on the actual first source ports in the centre bank.

* **Diffuse case:** if each coordinate atom is at most \(\epsilon\) times the centre size, all but \(O(\epsilon K^3+K^{5/2})\) pairs-of-centres and left leaves have all four left options live for both centres and have unequal centre gaps. Indeed each target uses only four states, the three equality tests cost at most \(12\epsilon B\) per target, the bracket count came from §1, and the number of tied-centre-gap pairs is at most \(\epsilon B^2\). For each of the \(\gg K^3\) right triples counted in §1, the actual relative right voltage is fixed. By §2 only \(O(1)\) left leaves can have all four options creating \(H=0\) with that right voltage. Give each actual left leaf one independent uniform physical chord preference shared by all centres, with a fixed fallback when that chord is illegal. On eligible triples the preferred chord gives both walks the same left head **and** companion; one or more of its four choices produces \(H\ne0\). Thus expected genuine \(H\ne0\) words are \(\gg K^4\), and a fixed preference works. This choice is made before a mode is tested.

* **A \(j\)-clone:** retain \(\ge\epsilon B\) centres with the same \(j\). A fixed vector of the four outer gaps determines the target's shape up to common translation. The genuine native equality of its two pair scores gives a polynomial of degree at most two in that translation. If both the quadratic and linear coefficients vanished, the two ordinary sums and sums of squares would already coincide, making the positive and negative unordered pairs coincide, impossible. Thus each gap vector accounts for \(O(1)\) actual leaves. Consequently some fixed left target chord role has \(\gg K\) targets with gap outside \(\{j,r_0\}\) for **every** \(r_0\): otherwise choose one failing \(r_0\) in each of the four roles and intersect their \((1-c)\)-dense two-element menus, with \(c<1/8\); there would be at most \(2^4\) possible vectors on a positive fraction of all targets. Use this fixed left role as the legal preference. Outside \(r=j\) the equal-score and cofactor obstructions involve at most two source heads each per target chord (because \(G/j\) is quadratic in the head for fixed \(j\)); the bracket failures are still sparse. Centre pairs with \(G=G'\) cost \(O(K)\). For every other pair the relative additive map \(r(G-G')/(j-r)\) is injective in \(r\). For each actual right triple it can cancel the fixed right voltage at at most one gap, leaving \(\gg K\) physical left choices; the aggregate dead-edge/cross-role error is \(O(K^{7/2})\). Hence \(\gg K^4\) genuine words have \(H\ne0\).

* **A \(G\)- or \(A\)-clone:** retain \(\ge\epsilon B\) centres in that clone. These cases need no left re-binding beyond a fixed legal preference and fallback. Compare two actual left target chords \((r,D),(s,E)\). For fixed \(G\), their \(\zeta\)-difference is a nonconstant rational function of the source \(j\) whenever the target states differ: if \(r\ne s\) the two live residues \(r(G-D),s(G-E)\) are nonzero at distinct poles, and if \(r=s\) the two residues differ. For fixed \(A\), use
\[
 \zeta=A r(j+r)+\frac{r(A r^2-D)}{j-r};
\]
the same pole separation holds, since the phase is live only if \(A r^2-D\ne0\). Each fibre has absolute bounded size, and each \(j\) has at most two physical centre heads in the clone. Write \(L_{cc'}(h)\) for the number of possible actual left chords common to that centre pair at relative voltage \(h\), allowing all four roles in this upper. A prescribed state \((r,D)\) itself has at most two possible heads. Fixing two target states and the first centre therefore gives \(O(1)\) second centres for the left collision unless the two states coincide. The total is
\[
 \sum_{c,c',h}L_{cc'}(h)^2\ll BK^2+B^2K\ll K^3.
\]
For fixed \(c,c'\) and actual right leaf the required left voltage is already read. Cauchy consequently gives \(O(K^{7/2})\) additive-equal common-boundary words when the left companion is recorded. To allow different companions at the same physical boundary, apply pointwise Cauchy with at most two companion sub-bins and average the nonnegative \(\|K_{\xi,1}\|_{HS}^2\) over the actual \(\xi\); the same upper holds for the original boundaries, including original weights after multiplying by the dyadic maximum. The always-legal right choice and the same availability proof as §1 on the left give \(\gg K^4\) positive physical words before this upper: with \(O(K^{3/2})\) absent edges on each shore there are \(\gg K^3\) walks, and \(O(K^2)\) possible old unrefined boundaries, so Cauchy and the \(O(K^3)\) repeated-centre deletion apply.

These cases exhaust the three possible large left atoms. In all of them the actual exact C02 cross-code can be kept: a true centre, exact level and its code leave at most \(M^{o(1)}\) choices for the other physical record by [C04 CP12](https://github.com/Su-long-ai/math/blob/research/c04-codegree-transfer/notes/c04-row-normalized-cartesian-cross-code-wedges.md). Thus rejecting same-code walks in either half removes \(O(M^{o(1)}K^3)=o(K^4)\) words, whatever admissible companion was chosen. This code is attached to the original record pair, not the new target role. [C02 CP22 §6](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-cartesian-good-wedge-role-switch.md#6-bounded-choice-and-weight-preservation) allows a bounded deterministic order among actual admissible candidates; a preference above can equivalently be placed first in that order. No phase value is overwritten, and no role is chosen after a frequency.

Finally the [actual two-independent-leaf Mellin collision bound](https://github.com/Su-long-ai/math/blob/9126a119ffd4c3aa1a1681fb35e0d94123631cb5/notes/support-native-three-center-word-quotient-saving.md) permits arbitrary deterministic physical target choice. Its sum of relative-word collision energies across distinct centre pairs is \(O(K^{11/2})\). Cauchy over the \(O(K^2)\) centre pairs bounds the \(V=1\) atom summed over them by \(O(K^{15/4})\). Imposing the actual common boundary only deletes terms, and the original weight cap multiplies these estimates by \(O(G^{-8})\). Thus deleting \(V=1\) leaves \(\gg K^4\) genuine \(H\ne0,V\ne1\) words in the very same chosen carrier. This is a strictly positive statement about the two literal labels, not two separately supplied signed lower bounds.

## 4. Near-full-width old off-axis mode bank, with the true weights

Write \(F=\|K_{\xi,\chi}\|_{HS}^2\) for the just-constructed original operator. Let \(X_\times\) be precisely its word sum restricted to \(H\ne0,V\ne1\); it is real and already has no repeated physical centre. Equivalently it is \((1-\mathbb E_\xi)(1-\mathbb E_\chi)F\), by exact Haar orthogonality, with the masks **inside** \(F\). Denote by \(\Theta\asymp K^4G^{-8}\) the true positive total before the two nontriviality cuts. On the actual bank \(\xi\ne0\), with a predeclared set of \(T\ge1\) characters including the principal character deleted, the restricted mean of each individual retained character satisfies
\[
 \left|\mathbb E_{\rm good}e_q(\xi H)\chi(V)\right|
                 \le \frac{T}{(q-1)(q-1-T)} .
\tag{2}
\]
This is the product of the exact nonprincipal additive mean and multiplicative full-Haar orthogonality; it would fail at an unremoved axis label. In particular the conditional mean loss is \(O(T\Theta/q^2)\) when \(T\le(q-1)/4\).

Apply the [physical Walsh estimate, §4](support-cp20-narrow-offcentre-no-box.md#4-physical-walsh-hypercontractivity-reaches-the-cutoff-eta-k2ll1) to \(X_\times\), with independent Bernoulli half-masks on the original physical centre, left and right leaves. Its fourth-degree coefficient at one actual unordered centre pair and its actual two outer leaves equals a fixed constant times the cosine of that genuine word and its unmodified physical coefficient. There is one packet per flag tuple. The deleted mode axes have Haar density bounded away from \(1/2\); the fourth-degree mean variance on good modes is therefore \(\gg\Theta^2/K^4\), and its pointwise upper is \(O(\Theta^2/K^4)\). In the hypercontractive positive-tail argument of that note, replace its mean-loss term by (2). This proves, whenever \(TK^2/q^2\) is sufficiently small, that one fixed physical mask satisfies
\[
 X_{\times,\mathrm{mask}}(\xi,\chi)\gg \Theta/K^2
\]
on \(\gg q(q-1)/K^2\) permitted old modes. The chosen mask also retains \(\gg K^4\) true both-different words: the masked positive word count has mean \(1/16\) of its unmasked value, and variance \(O(K^7)\) since only flag-overlapping packets can correlate. It is a polynomial of degree at most four in the mask signs, so fixed eighth-moment hypercontractivity bounds the probability of deviating by \(cK^4\) by \(O(K^{-4})\). This negligible bad-mask loss is taken before freezing one mask by Fubini, not by separately reselecting one for each mode. In particular \(K=o(q)\) permits deleting all characters of any bounded order; orders at most \(L\) can be deleted for \(LK\ll q\).

On the narrower range \(K^{7/4}\ll q\) and \(TK^2\ll q^2\), the same statement also applies to \(F-\mathbb E_\xi F\): its additional \(H\ne0,V=1\) terms cost \(O(\Theta K^{-1/4}/q)\) in the conditional mean by the actual Mellin collision cap. Neither conclusion is a positive lower for unprojected \(F-D\) at near-full width. The learned role rule was legitimately re-chosen on this **complete** CRT book; no assignment already bound to some global sparse roof is changed. There is no matching upper at the amplitude above and no eighth-moment closure.

[Exact regression](../experiments/support-cp20-both-labels.js): checks real \(p=30029,t=1681624\) book words with unreplaced phases/row weights; separately exhausts small native fields for the four-companion and fixed-gap-vector bounds, including a non-pure cubic affine case and the zero-pair-sum branch. The small field states test only the finite-field implications, not an integer book supplier.
