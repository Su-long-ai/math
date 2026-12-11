# Non-conservation of true equalities under fixed physical quartet translations

This is an absolute **same-law** limit to the genuine translated quartet construction in [1e456080](https://github.com/Su-long-ai/math/blob/1e456080/checkpoints/original-five-reading-genuine-translated-quartet-receiver.md). Keep exactly the original ordinary prime \(p\asymp P\), the original high angle \(\theta\), physical head, fifteen early colors and positive weight law \(\mu\). The sixteen true raw roots are unchanged before translating. At each of the four actual vertices \(i\), write \(w_i\) for its lower score, \((a_i,b_i)\) for its upper raw pair and \(c\ne0\) for the same genuine gap. For any eight fixed polynomial-height shifts, with at least one nonzero shift in each pair being tested, put
\[
   D_i=f(a_i+s_i)+f(b_i+t_i)-f(a_i)-f(b_i).
\]
The new gap of that vertex is exactly \(c+D_i\); the new quartet score is \(2w_i+c+D_i\). In particular preserving a row or column's **old paired four-plus-four equality** means equality of the two appropriate \(D_i\)'s, not equality of the newly hashed quartet scores. The arguments below do not invoke fresh-prime total variation. They apply to any of the fixed shifts chosen by that construction and do not sample new roots.

Let \(T=n^{5+\delta}\), \(P=n^{1+\sigma}\), \(Q\ge T/(Ln^4)\) be the genuine gap-vertex dyad, \(t\) be the number of early bins, \(L=M^{o(1)}\), and \(\lambda\) the genuine angular threshold. The bounds are
\[
\begin{array}{ll}
 \mu\{D_1=D_2\}\ll L t^{15} n^2P^2/(\lambda T), &\text{rows},\\[2pt]
 \mu\{D_3=D_4\}\ll L t^8 W/(\lambda Q),&\text{columns},\\[2pt]
 \mu\{D_1=D_2=D_3=D_4\}\ll L t^{15} n^3P^2 W^2/(\lambda TQ^2),&\text{all four},       \tag{1}
\end{array}
\]
where \(W=1\) if each relevant column shift pair consists of two nonzero integers of the same sign (in particular all eight shifts may be chosen positive in the forward construction), and \(W=n\) for arbitrary nontrivial pairs. The first line, more generally, covers any nontrivial affine equation of the row defects. The second covers any genuine affine constraint involving a column defect and any earlier retained defects; the prediction for that single defect may be an arbitrary real value selected after the **entire true row** and the **other** complete column are read, but not after reading the target column. A menu of \(J\) such predictions costs a factor \(J\). Deterministically ignoring some roots in an upper bound below never creates a new record in \(\mu\).

## 1. One fixed defect is a true quadratic norm, uniformly at arbitrary polynomial height

Write \(f(x)=A_0x^3+B_0x^2+C_0x+E_0\), \(A_0\ne0\), with integer coefficients (clear fixed denominators if needed). Define
\[
   X_s(a)=6A_0a+3A_0s+2B_0,\qquad
   K(s)=3A_0^2s^3+(12A_0C_0-4B_0^2)s.
\]
An exact expansion gives
\[
                  12A_0[f(a+s)-f(a)]=sX_s(a)^2+K(s).
\]
Therefore the two-root defect target \(d\), if attained, is a genuine integer and is equivalent to
\[
       s X_s(a)^2+t X_t(b)^2=N,\qquad N=12A_0d-K(s)-K(t).        \tag{2}
\]
All values have polynomial height uniformly over the shifts and over actual targets. If \(st>0\), the norm of
\(
 sX_s(a)+\sqrt{-st}\,X_t(b)
\)
in the imaginary quadratic field is \(sN\). A given nonzero norm admits at most \(\tau(|sN|)^2\) ideals, with at most six unit multiples per generator. Distinct actual pairs give distinct algebraic integers. There is at most one pair if the norm is zero, since both completed squares must vanish. The constants are uniform even if the discriminant grows with the shifts; the ideal factor bound uses only degree two, not the class group or a fixed quadratic field. This proves the same-sign assertion for non-pure cubics too.

If \(st<0\) and \(-st\) is nonsquare, use the same algebraic integer in the real quadratic field. Its two absolute embeddings on all actual solutions are bounded above by \(M^{O(1)}\), and by \(M^{-O(1)}\) below when the norm is nonzero. Since a real quadratic fundamental unit is uniformly bounded away from 1, each ideal has at most \(O(\log M)\) generators in this height range. The zero norm solution is again only \(X_s=X_t=0\). If \(st<0\) and \(-st=k^2\) is square, factor
\(
 (sX_s+kX_t)(sX_s-kX_t)=sN.
\)
A nonzero target costs at most \(L\); at \(N=0\) the two possibilities are rational affine lines. If exactly one shift is zero, there are at most two axis-parallel rational affine lines at any attained target. This final case has at most \(O(n)\) actual upper pairs for an unrestricted score residue, as do the two split-zero lines.

A genuine score residue restriction improves the split-zero exception on the **original** \(p\)-clean rows. On any such rational affine line use a primitive integer equation. If both raw slopes reduce to zero modulo \(p\), there is no actual point (the constant cannot reduce to zero by primitivity). Otherwise the line reduces nontrivially, and substituting its linear parametrization into \(f(a)+f(b)\) gives a polynomial of degree at most three. If this polynomial is nonconstant, every fixed old residue allows at most three raw residue pairs per line, each corresponding to at most one actual pair by score injectivity on the original roster. For a non-axis line any constant restriction has the **one** possible residue \(2f(-B_0/(3A_0))\bmod p\) in good characteristic: depress the two variables, substitute \(Y=\alpha X+\beta\), and the top cubic and quadratic coefficients force \(\alpha^3=-1,\ \beta=0\). An axis line never has constant restriction. Thus all targets have at most \(L\) upper-pair lifts when the original row's common residue is not this one centre. No restriction is claimed on the independently enlarged alphabet.

## 2. Row, column and four-vertex accounting with the unchanged original weights

Each true binary score in the parent source is noncentral over the integers and has \(L\) exact lifts. In any fixed old \(p\) score residue there are at most \(n\) original pairs: choose one raw root (\(\le n\)), then use the actual old score injectivity to recover its mate. The fixed original first **lower** raw head has at most one mate for each fixed such residue. The parent source has genuine total weight
\(\gg \lambda TQ^2/(Ln P^2 t^{15})\);
each complete row word supports at most \(LQ^2\) column weight. These are the pre-existing physical caps and lower, not counts after changing the weights on the enlarged alphabet.

For any nontrivial affine prediction on the two row defects whose second-row coefficient is nonzero, choose the first full vertex after the fixed lower head: choose its mate (\(\le n\)), then its upper pair in the same old score residue (\(\le n\)). It determines \(c\), the common residue, and the exact target for \(D_2\). Outside the exceptional centre the second upper pair costs \(L\) by §1, and its true lower score is exact from \(c\), costing \(L\). If only \(D_1\) is active in the affine equation, choose the first lower head's mate, price the first upper pair by the exact target and old residue, and choose the second lower pair in that residue (\(\le n\)); the second upper score is now exact. Either way there are \(\ll Ln^2\) row words. At the exceptional old residue the initial mate is fixed; the first upper pair and second lower pair may each be freely chosen in that residue at cost \(n^2\), and the remaining score is then exact. This pays the whole exceptional row subpopulation, with no assumption that it is absent. Multiply by the column weight cap and divide by the actual normalized weight to obtain the first estimate in (1).

Given the actual entire row, \(c\) is fixed. For any prediction after the other complete column, the target \(D_i=d\) allows \(LW\) upper pairs and then \(L\) lower pairs from their true score and \(c\). There are \(O(Q)\) choices for the other column. Weight of any record is at most \(L\). The genuine lower weight for these independently fixed eight bins on that retained row is \(D_r\gg \lambda Q^2/(Lt^8)\). Division gives the second bound uniformly for each such true row (after integrating its first completed column, not a claimed lower for each conditional first-column weight). Thus two shifts of like sign buy \(W=1\), while arbitrary signs still pay the original \(Q\gg n\) excess.

If all four gaps must remain a new common gap, first perform the \(\ll Ln^2\) physical row count with \(D_1=D_2\). Its first vertex fixes the exact common defect. Each column must match this same predicted defect; both together cost \(\ll LW^2\) true pairs of column vertices. Multiplying and dividing by the actual full weight proves the last line. For the near-full exponents, the individual tests in (1) are power-small even with \(W=n\) under the original positive-source slack. Thus for a typical original positive record, the forward translated quartet construction cannot simultaneously preserve even the two-row original equality, let alone every original crossed edge. This is not a claim that some *different* equality cannot occur in the new alphabet. It does not obstruct methods that construct a new receiver without needing to transport the old equalities.

These estimates are uniform **before** the optional enlargement thinning. If the shifts and one equality test are fixed, independent common \(\tau\)-thinning of the eight translated roles multiplies its expected actual surviving weight by exactly \(\tau^8\). Markov with any fixed smaller power and the existing mass-concentration argument gives a simultaneous version for a choice of marks with the same favorable translated-quartet behavior (when that behavior is ensured by a power-small mean failure). This does not assert preservation of the bound by every arbitrary thinning, or by recomputing an unrelated positivity law.


## 3. Predeclared shift menus and fixed numeric gaps

A library of \(J\) weakly or strongly signed **eight-shift patterns** can be offered before the raw record is read, with an adversarial pattern selected for every completed record. Union bound multiplies the corresponding bound in (1) by \(J\). In particular positive constant capture of the row equality demands at least \(\lambda T/(Lt^{15}n^2P^2)\) patterns, and conserving a common gap at all four vertices with all like-sign pairs requires at least \(\lambda TQ^2/(Lt^{15}n^3P^2)\) patterns. For a fixed list of \(K\) scalar translations, even choosing them independently by role gives only \(K^8\) patterns. This quantifies the failure of using a bounded list, without constraining a raw-adaptive translation rule that can range over an unrestricted list.

If the numerical gap itself must remain \(c\), all defects must be zero, more restrictive than just equality of the four defects. More generally if a single shared added defect is prescribed ahead of the whole record, each like-sign upper pair is individually limited to \(L\) choices by (2). After the fixed lower head, only its mate is still free (\(\le n\)); it and the first upper choice fix \(c\), and all three remaining lower scores are then exact. The physical sixteen-root count is \(\ll Ln\), with normalized mass \(\ll Lt^{15}n^2P^2/(\lambda TQ^2)\). By contrast (1) allows that shared defect to be chosen freely and differently by each true word.

## 4. Exact finite controls on GitHub

[GitHub Actions #48860228534, job 150248845051](https://github.com/Su-long-ai/math/actions/runs/48860228534/job/150248845051) passed all eight checks, including this [BigInt regression](../experiments/support-native-true-quartet-translation-nonconservation.mjs). For \(f(x)=2x^3+5x^2-7x+11\) there were 3,249 actual integral pairs for each of four shift-sign choices; both like-sign and the real nonsplit opposite-sign check had maximum attained defect fibre 2, and zeroing one shift had maximum 57. A separate actual split-zero example for \(f(x)=x^3+3x^2+2x+4\), \(p=37\), had 36 true upper pairs whose scores were all **noncentral as integers** but in the single centre residue modulo \(p\); 12 could coexist with global raw-score injectivity, so the true exceptional centre must not be assumed absent. Finally, at the true fixed gaps and same old clean \(p\), the pure \(p=1093\) and non-pure \(p=101\) recuts checked 2,730 and 990 physical private sixteen-root ledgers respectively: for the selected positive shifts all preserved the native congruence but none kept either exact paired equality. The finite fixtures calibrate, not prove, the weighted asymptotic bounds.


## 5. More generally, a true whole-vertex-adaptive conic receiver

Keep the same physical law. After the **entire first physical row vertex** has been read (four actual roots, not simply the earlier pinned head), allow any nonzero real polynomial \(J(a,b)\) of total degree at most two, including a mixed \(ab\) term, and require the second row's **true upper pair** to belong to \(J=0\). The choice of curve may depend on that first vertex, the original angle, colors, ordinary old \(p\), and any other information fixed before the target vertex, including a late fresh \(q\). Then the captured mass is still
\[
                        \ll L t^{15} n^2P^2/(\lambda T).            \tag{3}
\]
One may prescribe a bounded menu at the cost of its size. Likewise after the actual entire row and other full column are known, any such real conic on the target column's true upper pair costs \(\ll L t^8 n/(\lambda Q)\). No fit may use the unread target pair. These tests follow from actual counts and do not assert any supplied adaptive conic automatically fits significant weight.

First rationalize the **exact** real zero condition. For each chosen curve, take a basis of the evaluation vectors \((1,a,b,a^2,ab,b^2)\) over integer raw points on its actual finite hit set. Their span has dimension at most five because the real coefficient vector annihilates it. A rational nonzero annihilator, obtained by a bounded-size minor, has integer coefficients of polynomial raw height and vanishes at least on that true hit set. When the set is nonempty no nonzero constant alone suffices. It is enough to count this rationalized conic, which may depend on the prefix and need not have the original real conic's type. This rationalization is an upper-bound proof using the possible hit set, not an authorization to choose a different conic for each target.

For a rational affine conic with Hessian of rank two, translate to its rational centre and clear denominators by polynomial-height integers. After an integral invertible linear change if necessary, the form is \(P X^2+QXY+RY^2=N'\) with \(P\ne0\). Its norm expression is \((2PX+QY)^2+(4PR-Q^2)Y^2=4PN'\); §1 applies with the same uniform units and ideal argument. If split with zero norm it is a union of two rational affine lines, paid in the old residue as before. The rank-zero restrictions are affine lines or empty. In rank one, if the linear term along the null direction vanishes, the conic is a union of parallel lines, and only rational ones can contain rational points. Otherwise it is a genuine parabola.

For such a parabola choose a primitive integer equation and reduce it over the old \(\mathbb F_p\). Its Hessian remains rank at most one. A vanished variable part gives a nonzero constant (empty); a degenerate restriction is affine or a subset of at most two lines after linear changes. Intersections with the specified actual score residue then cost \(O(1)\) as in §1 unless that residue is the same single old score centre. If the reduction remains parabolic, write its affine field parametrization \((a(t),b(t))\), of polynomial degree at most two, with independent quadratic and linear coefficient vectors; this comes from solving the null coordinate as a quadratic in the other. The polynomial \(f(a(t))+f(b(t))\) is nonconstant. To verify it, depress the two variables. If either parameter coordinate has degree less than two, the other gives an uncancelled sixth-degree leading term. Otherwise cancelling the sixth-degree coefficient would force \(b=\zeta a+L(t)\) with \(\zeta^3=-1\) and \(\deg L\le1\) in the depressed coordinates. Cancelling degrees five and four now forces respectively the linear and constant coefficient of \(L\) to vanish (the linear part of the depressed cubic itself has degree at most two in \(t\)). This would put the entire parametrized image on a line, contrary to the independent coefficient vectors. Hence among raw pairs reducing to the specified old score residue at most six are possible modulo \(p\), with unique actual lifts by original roster injectivity.

This proves at most \(L\) actual upper pairs per late chosen conic outside the **same** old centre, regardless of how the conic varies with the first vertex. The centre costs \(\ll Ln^2\) whole row words after the true head even without imposing any extra curve. Outside it, enumerate the first vertex in \(\le n^2\) ways, choose the targeted true upper pair in \(L\) ways, and obtain the targeted true lower score from \(c\). The original full mass ratio proves (3). For a column the crude uniform \(2n\) bound for a nonzero polynomial of degree at most two on \(A\times A\) is already sufficient, with no old residue restriction: each free raw position ranges over the actual finite alphabet. This receiver does not apply verbatim to a modular curve at an unrelated fresh prime (the determinant transfer below supplies a separate proof), or to approximate real hits. Degree three also introduces the original binary-score curve itself, so allowing arbitrary cubic equations would not give a new restriction.


## 6. The same *fresh* prime: adaptive true raw conics, jointly across four physical pairs

The exact real result does transfer to an arbitrarily adapted modular conic at a **fresh** prime by using six actual points rather than pretending a modular conic is a small real lift. This applies directly to the original task's surviving row and column labels.

Let \(G\) be any of the legal **true physical** prefixes below, \(\pi_G\) the conditional law of a target actual raw pair, and
\[
    A_G=\max_{\substack{J(a,b)\ne0\ {\rm real}\\\deg J\le2}}\pi_G\{J=0\}.
\]
The finite population has finitely many hit sets, so the maximum is well defined. Put \(E_{\rm row}=L t^{15}n^2P^2/(\lambda T)\) and \(E_{\rm col}=L t^8n/(\lambda Q)\). The following averaged exact bounds, always under the same original \(\mu\), hold:
* for the first row's true upper pair after fixing the first lower **complete pair** (i.e. additionally reading the fixed head's actual mate), \(\mathbf E_G A_G\ll E_{\rm row}\);
* for either pair of the second row after the first full vertex, \(\mathbf E_G A_G\ll E_{\rm row}\);
* for either pair of the first column after the full two-row word, and either pair of the second column after that row word plus the complete first column, \(\mathbf E_G A_G\ll E_{\rm col}\).

The second and fourth are §5; selecting a lower rather than an upper pair costs the same, since the partner's score is exact from \(c\). For the first statement, outside the distinguished old centre the known first lower pair fixes the genuine old residue; the chosen first upper conic costs \(L\) there, and then the second lower score comes from at most \(n\) actual pairs in that same residue, with its true upper score exact. Taking at most \(n\) first mates gives the same \(\ll Ln^2\) row count. At the distinguished centre revert to the old \(\ll Ln^2\) count without the extra condition. For the third statement, any targeted first column costs \(\ll n\) pairs and then \(L\) opposite pairs from \(c\), while the unlabeled second column costs \(O(Q)\); divide by the actual retained row weight \(D_r\). More generally a modular polynomial tested at the **original** prime \(p\), not the fresh one, has a direct stronger form. Off the old centre the binary score cubic is absolutely irreducible: any linear factor over the algebraic closure not at infinity is one of the affine lines already classified, and the line at infinity cannot divide its leading terms. Thus a degree-\(h\) polynomial not divisible by that score cubic cuts at most \(3h\) residue pairs by Bézout and original roster injectivity. The old centre can always be paid as a whole on the true row.

For the fresh claim, choose independently at each \(q\asymp Q_f\) and true prefix \(G\) any nonzero polynomial \(J_{q,G}\) of degree at most two over \(\mathbb F_q\), and let \(u(q,G)=\pi_G(J_{q,G}=0\bmod q)\). Sample six true raw pairs independently from \(\pi_G\). If all six lie on the selected modular conic, their evaluation determinant in the basis \((1,a,b,a^2,ab,b^2)\) is zero modulo that exact \(q\). If the integer determinant is nonzero, its height is polynomial and it has \(O(1)\) such dyadic prime divisors. If the integer determinant is zero, at some step a sampled evaluation vector lies in the proper span of the preceding \(\le5\) vectors. This entails a true exact conic given those previously sampled points, with conditional probability at most \(A_G\) at that step. Hence the exact determinant is zero with probability at most \(6A_G\), even when repeats occur and with all original weights. Averaging over the fresh prime bank and then the true prefix gives
\[
  \mathbf E_{q,G}u(q,G)^6\ll 6\mathbf E_G A_G+L/Q_f,\qquad
  \mathbf E_q\mu(J_{q,G}=0\bmod q)\ll (\mathbf E_G A_G+L/Q_f)^{1/6}.        \tag{4}
\]
The samples and law are independent of the fresh bank. In particular no freshly clipped, \(q\)-dependent conditional measure is used in the divisor step. Restricting the numerator to any further mask only decreases it; renormalization would need a separate lower mass.

For a **single shared** fresh prime, simultaneously read four actual raw pairs \(R_1,R_2,R_3,R_4\), in the order just given (the second row and each column may use either of its paired true binary scores, but not both). Let \(P_q(R_1,R_2,R_3,R_4)\) be any nonzero polynomial over this same fresh \(\mathbb F_q\), chosen after \(q\) (also allowed to know the first lower head's actual mate). Suppose its degree in each two-coordinate block separately is at most two; it need not separate between blocks. It may have total degree as large as eight. Pick a nonzero coefficient in its polynomial expansion in the last block, then a nonzero coefficient in that polynomial as expansion in the previous block, continuing to the first. Follow this chain at the actual reads. Whenever an earlier chosen coefficient survives, the next restriction is one nonzero conic in the next pair after its legal prefix. Thus \(P_q=0\) entails at least one of four such conic events. Applying (4) with those actual prefixes and adding gives
\[
 \mathbf E_q\mu\{P_q(R_1,R_2,R_3,R_4)=0\}
 \ll (E_{\rm row}+L/Q_f)^{1/6}+(E_{\rm col}+L/Q_f)^{1/6}.         \tag{5}
\]
One may also include the first true mate as an initial one-variable block of degree \(h\): a fixed mate costs \(\ll Ln^2\) original row words, so its fresh \(h\)-element residue menu is paid by the usual pair-collision plus Cauchy argument with additional \(O(\sqrt{h(E_{\rm row}+L/Q_f)})\). If it is used as a polynomial block, the other polynomial coefficients cannot be allowed independent arbitrary dependence on that same mate before evaluating it.

This is a fresh simultaneous **eight raw-coordinate** bound, not a claim of near-uniformity in all \(q^8\) cells or of a new original scalar moment upper. The four pairs have specific early-data limits; testing two opposite pairs of the same vertex after each other could simply encode their already known exact score relation. A genuine unresolved bridge is to force one of these late same-\(q\) low-bidegree constraints, or the exact conic or raw lattice small volume, on a nonnegligible part of the source. The proven graph, angle, and near-uniform translated outputs alone do not supply such a constraint.
