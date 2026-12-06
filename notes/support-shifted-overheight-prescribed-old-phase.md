# Preserving a prescribed old signed phase under an overheight *shifted* pole bank

**Main E8 remains OPEN.** This isolates a different operation from [the true unshifted two-face product-PSD](https://github.com/Su-long-ai/math/blob/04261e2b3bcc26999a36a6d2790eb986b454e3da/notes/support-native-two-face-complementary-psd.md): one may calibrate a new **globally fixed** integer in the complementary denominator and retain the already proved old signed lower, even with arbitrarily many fixed superlinear banks. The calibrated rational word is different in characteristic zero and at the fresh primes. It agrees with the old word only at the prescribed old local precision. The new measured prime names are not paid. In particular this is not a way around the original zero-diagonal barrier for the **unshifted** pole.

## 1. Retain the complete original signed law

Use an already available true finite marked law \(\mathcal S\) on actual original eight-root records and their actual outer data, including their measured old prime \(p\) when applicable. Write actual nonnegative weights \(w_\rho\), \(W=\sum_\rho w_\rho\), and a previously specified complex test \(u_\rho\), \(|u_\rho|\le1\), with
\[
                    \Re\sum_\rho w_\rho u_\rho\ \ge \sigma W>0.
 \tag{1}
\]
There is no independence of roots or amplitudes and no new sign-selection step. Rotating by a previously fixed unimodular constant is allowed when the earlier result only provides magnitude. For one actual crossing face use the literal symbols \(a,b,D,N,Q_1,Q_2\) of the [original complementary word](support-fresh-dual-denominator-and-second-jets.md), so
\[
 A=ab,\qquad R=D/A,\qquad \Phi=AQ_1Q_2N^2/D^2,\qquad R\Phi=Q_1Q_2N^2/D.
\]
Require all these factors \(a,b,D,N,Q_1,Q_2\) nonzero on the already signed stock, not by an unpriced new deletion. Suppose a known genuine integer level tag \(L_\rho\ne0\) of polynomial height is divisible by the true old prime. It may be the actual exact level \(t\), **or** the actual old crossing score difference \(d\) for a law with \(p\mid d,\ p\nmid t\). These are different positive laws. Let \(B\) be a fixed positive integer and write \(m_\rho=L_\rho^B\). All physical integers other than the global coefficient below have polynomial height in \(M\).

For an integer \(\lambda\) put
\[
       D_\lambda=D-\lambda m_\rho A,\qquad
       R_\lambda=D_\lambda/A,\qquad
       \Phi_\lambda=AQ_1Q_2N^2/D_\lambda^2,\qquad
       R_\lambda\Phi_\lambda=Q_1Q_2N^2/D_\lambda .
 \tag{2}
\]
If the actual old \(p\ge M^\beta\), choose \(B\) exceeding the largest possible \(v_p(D)\) by the fixed prescribed old digit precision \(s_0\), using the known polynomial height and this positive \(\beta\). Then for **every** integral \(\lambda\),
\[
 D_\lambda/D\equiv1\bmod p^{s_0},\qquad R_\lambda-R\in p^B\mathbb Z_p.
\]
In particular the old angular valuations and unit digits of the three indicated literal words are preserved when changing from \(D\) to \(D_\lambda\); their multiplicative change is a power of \(D_\lambda/D\). An old additive unshifted word not involving \(D\) is unchanged. If a separate old rational expression requires more precision after multiplying a known p-power, increase \(B\) by that known amount first. This assertion does not insist that an arbitrary old signed test is a function of just these three words: the marked law always retains its original test in (1), and (2) gives the stated local transport for the relevant rational words with that precision.

## 2. A single global calibration preserves the original sign, not only mass

Choose any **fixed finite** number \(k\) of distinct fresh dyadic prime banks \(\mathcal Q_i\) at polynomial scales \(Q_i\), separated from the old prime bank; each may be superlinear in the root count. Assume they have their usual \(\asymp Q_i/\log Q_i\) size (fixed positive-density progressions are allowed), and choose scales with
\(\max_i(\log Q_i)/Q_i=o(\sigma)\). The \(k\) slots may inspect the same physical face, or finitely many specified actual faces; for multiple faces use the corresponding letters in (2) and the same \(\lambda\). At each attempted prime veto the divisors of the actual nonzero physical product
\[
                           A D N Q_1 Q_2 L_\rho.
\]
There are only \(O(1)\) of these in each bank for each actual record, regardless of its weight or sign. The veto on \(D\) ensures the measured shift at these fresh primes is genuinely nonzero. On every eligible tuple \(\mathbf q=(q_i)\), impose exactly
\[
                        q_i\mid D_\lambda,\qquad D_\lambda\ne0
 \tag{3}
\]
on its assigned face. This is an actual divisibility at a named prime, and \(q_i\) is a pole of \(R_\lambda\Phi_\lambda\) of order precisely \(v_{q_i}(D_\lambda)>0\); the reduced denominator of \(R_\lambda\) is a \(q_i\)-unit. It is **not** a pole certificate for the original \(R\Phi\): in fact the sieve asks \(q_i\nmid D\).

Sample one ordinary integer \(\lambda\) uniformly from \([1,H]\), with
\(H\gg \sigma^{-1}\max_{\mathbf q}\prod_i q_i\) and fixed power slack. If (1) has inverse-polynomial \(\sigma\), this is still a polynomial-height integer box for any fixed \(k\) and bank exponents. For each record and eligible tuple, invert \(m_\rho A\) at every \(q_i\). The conditions (3) ask for **one** residue class modulo \(\prod q_i\). Exact equality \(D_\lambda=0\) removes at most one calibration integer per distinct face in that tuple. Thus the true conditional probability is
\[
                 (\prod_i q_i)^{-1}+O_k(1/H),
\]
uniformly at every physical record, even if many different records share one prime name. No choice of \(\lambda\) has yet depended on the record. Summation over the genuine bank and its bounded per-record veto sets gives the expected multiplicity \(J_\rho(\lambda)\) of its actual allowed tuples in the form
\[
 \mathbb E_\lambda J_\rho(\lambda)
   =\mathcal H\,\bigl(1+O_k(\varepsilon_M)\bigr),\qquad
 \mathcal H=\prod_{i=1}^k\left(\sum_{q\in\mathcal Q_i}1/q\right),\qquad
 \varepsilon_M=\sum_i\frac{\log Q_i}{Q_i}
                        +\frac{\max_{\mathbf q}\prod_i q_i}{H}
                =o(\sigma).
 \tag{4}
\]
This uniform **relative** error is important for a signed rather than positive input. Multiply (4) by the signed weights in (1), and also by the unsigned weights. The expectation of
\[
 \Re\sum_\rho w_\rho u_\rho J_\rho(\lambda)
                    -\frac{\sigma}{4}\sum_\rho w_\rho J_\rho(\lambda)
\]
is \(\gg\mathcal H\,\sigma W\). Freeze a single global value attaining this lower. Thus the original signed mode survives on the exact same octets with their original outer data and new genuine shifted-pole labels. It retains **both** a Haar-cost aggregate absolute lower \(\gg\mathcal H\,\sigma W\) and signed ratio at least \(\sigma/4\) relative to the retained marked mass. No postselection on the sign is made, and no old nonprincipal character is silently replaced. Once \(\lambda\) has been fixed, exact nonzero shifted determinants are still polynomial-height integers and each measured prime name attaches boundedly often in its bank. The values \(D_\lambda\) can be much larger than the raw height: the bound here is polynomial height, **not** height comparable to \(M^3\).

## 3. What these overheight labels read, and what they do not price

For one assigned face with all its named primes known, let \(P_0\) denote their product. If \(m_\rho\) is known, we have the honest congruence
\[
                       R\equiv\lambda m_\rho\bmod P_0,\qquad (A,P_0)=1.
\]
If \(|D|\le H_D,\ |A|\le H_A\) on the original physical roots and \(P_0>2H_DH_A\), this recovers the **unshifted exact rational** \(R\) uniquely, by cross multiplication between two candidates. The size of \(\lambda m_\rho\) does not enter the uniqueness bound because it is the given right-hand residue, not a competing rational reconstruction. Conversely \(P_0\) exceeding the raw height alone does not imply recovery of a rational of general \((H_D,H_A)\) height, and \(|\lambda m_\rho|\) may be much larger than the CRT product. Thus these marks do not force \(D_\lambda=0\) by comparing with the original unshifted height. A known list of \(J\) values for \(m_\rho\) gives at most \(J\) rational candidates at over-rational height; if the tag is genuinely unobserved and has no short menu, this label cost must be stated explicitly.

A sharper **integer five-prefix** statement uses the actual face geometry, not rational reconstruction. Give a full source row \(E\) and one actual opposite endpoint \(X\) of this fixed face; the exact original \(t=t(E)\) is then known at no extra cost beyond this prefix. If \(m_\rho=t^B\), the true unknown \(Y\) solves
\[
    Q_f(y,Y)-\bigl(c(x,X)+\lambda t^B\bigr)(Y-y)=0\bmod q_i,
           \qquad c(x,X)=Q_f(x,X)/(X-x),
\]
a genuine monic quadratic in \(Y\) at each provided \(q_i\), with \(X-x\) a unit. Thus \(P_0\) exceeding the interval of actual possible \(Y\)'s already gives \(2^k\) actual endpoint candidates by CRT. The genuine original \(t\) and the now known first target chord read its other two physical roots at binary divisor cost on the private injective tail. This is an \(L\) fibre for fixed \(k\), **given the names**, with no priced name menu.

If the old level for the gauge is the actual cross difference \(d\), the rational reconstruction statement still requires exact \(d\) (or a priced list). In the five-prefix statement this is avoidable on the specified physical face: its \(d\) is the fixed known signed score sum plus or minus \(f(Y)\). Substitute its polynomial in \(Y\) into the last display in place of \(t\). The leading coefficient of the resulting degree \(3B+1\) polynomial is a \(q_i\)-unit, because (3) and the eligibility veto force \(\lambda\ne0\bmod q_i\). It has only \(O_B(1)\) roots per named prime. At product greater than the raw \(Y\)-interval the same actual integer completion follows. For an old tag involving additional unknown slots not expressible this way, no such five-prefix read is asserted.

The construction explains a diagnostic distinction: **prescribed primary signed bias plus named-prime recoverability can coexist simply by a measured global calibration of a different rational word.** That is useful when an auxiliary calibrated label is admissible, but it neither supplies unshifted large primes nor bounds the global menu of successful labels. It cannot be recited as a native unshifted E8 proof.

[Exact regression](../experiments/check_support_shifted_overheight_old_phase.js) checks an actual private pure-cubic eight-root fixture with nonzero original \(t\), old p=5, an old literal R pole, three true shifted fresh primes, preservation through p^4 in the old word-unit ratio, and unique physical \(Y\) in the tested interval. A separate small full CRT box verifies a signed linear-weight average, not an original asymptotic excess example.

## 4. Rigorous conditional name entropy on the newly generated signed stock

Here is a precise price obstruction for its **actual shifted** prime names, separate from the arbitrary size of \(\lambda\). Assume the old physical outer marks have at most \(L=M^{o(1)}\) choices per underlying original octet at the stage of (1), and the old nonnegative weights are dominated by the product of its eight true root weights \(w_z\), normalized by \(\sum_z w_z^\tau=1\) for some \(\tau\le8/5\). Use no arbitrary extra mark even if it carries a deterministic sign. Require the shifted constructions on the two physical corresponding faces, with disjoint banks and product greater than the true integer root interval on **each** face. The signed mask proof in §2 applies simultaneously to those two faces with the same global \(\lambda\). Both faces' required nonzero real factors are imposed on the old stock before this step (or removed at independently paid original costs).

The two marked faces already cover every one of the eight real full-shore-plus-one-target prefixes, without eight independent copies of the octet. If the whole given shore is the second row rather than the first, both cross displacements flip, \(A=ab\) is unchanged and \(D\) flips sign. Read the same shifted divisibility with calibration \(-\lambda\) on that reversed display. Take \(B\) even to preserve the multiplier when \(L_\rho\) is the exact old \(d\), which also flips sign. For the latter law, the equality of the original two exact row levels says that the upper directed crossing difference equals the lower directed crossing difference (with the same upper-minus-lower convention as in the definition of \(t\)). Thus on whichever physical face contains the one observed target root, that same \(d\) is the needed known polynomial in its remaining target root. This verifies the five-prefix receiver for all eight displays, without exposing another slot or knowing \(d\) in advance. If \(L_\rho=t\), the exact \(t\) is read from the given full shore instead.

Suppose \(W\sigma\) is inverse-polynomially bounded below, with polynomial-height roots and total marks as above. Choose a single true **eight-slot weight dyad** from the already signed retained stock. One retains signed sum \(\gg W\sigma/L\): first discard weights \(w_z\le M^{-C}\) for sufficiently large fixed \(C\), whose entire absolute mass is negligible by the polynomial number of true records and actual bounded mark attachment. Then partition the signed sum into the \(O((\log M)^8)\) physical coordinate dyads, using its real part, and pigeonhole. This step is after the genuine shift supply, so no symmetric dyad assumption is falsely applied to the previous signed lower. Write \(W_\ast\gg W\sigma/L\) for the retained **unsigned** mass of this one dyad, and use its normalized unsigned law for probability and Shannon entropy. Let the eight slot palette sizes be \(n_i\) and their maximum weights \(b_i\); on a nonempty dyad \(n_i b_i^\tau\ll1\). Each physical slot appears in exactly five of the eight projections (four times in its full shore and once as the singleton). Choose one prefix whose palette volume is therefore
\[
               \#\mathcal F\le (\prod_i n_i)^{5/8}.
\]
The choice is among these eight actual projections of the same fixed dyad, not a choice per octet. If \(C\) is the actual **named tuple on its corresponding face alone**, each \((F,C)\) admits only \(L\) true integer completions. The other face's labels, and the already allowed outer marks, have only \(L\) attachments to any one complete true octet; this uses their actual nonzero shifted determinants and fixed polynomial height. Hence the total weight of one \((F,C)\) atom is at most \(L\prod_i b_i\).

It follows immediately that **any** forecast of at most \(J\) actual tuple names for each actual prefix has captured weight at most
\[
               L J\,\#\mathcal F\,\prod_i b_i
                \ll LJ\,(\prod_i n_i)^{5/8-1/\tau}\le LJ .
\]
There is also an actual Shannon conditional entropy bound, not merely a support-size assertion. Let \(m_F\) denote each prefix's mass in the chosen unsigned dyad. Its conditional maximum atom is at most \(L\prod_i b_i/m_F\), so its conditional Shannon entropy is at least \(\log(m_F/(L\prod_i b_i))\) (using a negative lower bound when harmless). Averaging over \(F\), and using \(\mathbb E\log m_F=\log W_\ast-H(F)\), gives
\[
 H(C\mid F)\ \ge\
      \log W_\ast-H(F)-\log L-\sum_i\log b_i
 \ \ge\
      \log W_\ast+(1/\tau-5/8)\log\!\left(\prod_i n_i\right)-\log L-O(1).
\]
All spectra are discrete and logs here are natural. In particular this is \(\ge\log(W\sigma)-o(\log M)\), positive of order \(\log M\) if the original usable signed mass is a fixed power. On an unweighted \(n\)-root stock the same argument with atom bound \(1\) instead gives \(H(C\mid F)\ge\log W_\ast-5\log n-\log L\). The advertised entropy is for the variable selected **prime names** on one physical prefix and its one face, not for a fixed CRT word or for the integer calibration. No such entropy law or label cost on the unshifted fresh primes follows by analogy.

## 5. At genuinely higher rational-product height, read from four raw roots, even for unknown old d

Let \(L_\rho=d\ne0\) be the literal crossing score difference, or its equivalent reading on the other original face by exact equality of the original \(t\)'s. The marked primes are units on \(A d\). Thus the **actual** rational tag being read can be
\[
                     \Theta=\frac{R}{d^B}=\frac{D}{ab\,d^B}
                         \equiv\lambda\bmod P_0 .
\]
The old \(d\) need not itself be known to do this reconstruction. With original height ceilings \(|D|\le H_D,\ |ab|\le H_A,\ |d|\le H_d\), choose \(P_0>2H_DH_AH_d^B\). Cross multiplication gives uniqueness for \(\Theta\) with those original bounds. This is genuinely more height than §3's raw interval and, in general, more height than needed for \(R\) when \(d\) was already given. Still no factor involving the large global \(\lambda\) belongs in the uniqueness bound.

There is an exact **denominator-only** receiver for \(\Theta\), including the primitive ray on which denominator-only recovery for unscaled \(R\) fails. Fix the two actual source roots \(x,y\) with \(x\ne y\), and let \(m_0=\operatorname{den}(\Theta)\) be supplied. Write
\[
 a=h a_0,\quad b=h b_0,\quad h=\gcd(|a|,|b|)>0,\quad (a_0,b_0)=1,
 \qquad A_0=f'(x),\quad B_0=f'(y),\quad C_0=a_0 B_0-b_0 A_0 .
\]
The identity in the [unscaled denominator receiver](https://github.com/Su-long-ai/math/blob/ea37b272/notes/original-moving-secant-reduced-denominator-receiver.md) gives
\[
 R=h(b_0-a_0)+3(y-x)+\frac{C_0}{h a_0b_0}.
\]
As \(m_0R=\operatorname{num}(\Theta)d^B\in\mathbb Z\), one has \(a_0\mid m_0 A_0,\ b_0\mid m_0 B_0\). For each of these subpower-many primitive directions with \(C_0\ne0\), one further has \(h\mid m_0C_0\). In the actual ray \(C_0=0\), use \(h\mid d\), because each of the two individual exact cubic score differences is divisible by its true raw displacement. Then \(h\mid m_0R\) by \(B\ge1\), so \(h\mid3m_0(y-x)\ne0\). This gives the same divisor-sized list for \(h\) even on this ray. All numbers have polynomial height. No numerator, \(d\) number, or target root is needed. More generally the same ray test works for any genuine nonzero integer gauge tag \(L(a,b)\) with \(h\mid L(a,b)\), such as an integral polynomial in the displacements without constant term. A constant gauge tag not divisible by \(h\) does not give this ray argument.

Thus one full actual source row and the given named product of a single crossing face can reconstruct its opposite chord even for an initially **unobserved** old \(d\). Its actual exact original \(t\) reads the companion target pair at the usual binary divisor cost. For an old \(t\)-gauge the corresponding statement at the appropriate over-rational height follows directly from known \(t\) and the existing exact-\(R\) receiver (where giving the exact \(R\) also resolves the primitive ray).

The stronger height also strengthens §4's conditional-name conclusion. One face can be read in either direction: \(R\) changes sign, \(d^B\) does not with \(B\) even, and the residue becomes \(-\lambda\) in reverse. After the **same** signed dyad selection one may choose the cheaper of the two full four-root shores, so that \(\#\mathcal F\le(\prod n_i)^{1/2}\). The same actual \((F,C)\)-atom argument now gives
\[
 H(C\mid F)\ge
   \log W_\ast+(1/\tau-1/2)\log(\prod_i n_i)-\log L-O(1),
\]
and the corresponding short-menu estimate is \(LJ(\prod_i n_i)^{1/2-1/\tau}\) in true unsigned weight. On uniform unweighted records the entropy bound is \(\log W_\ast-4\log n-\log L\). This four-root bound concerns the longer product needed to read \(\Theta\); it is not interchangeable with the cheaper five-root raw-height product. An early menu of \(J\) exact reduced denominators \(m_0\) per full row is likewise a genuine \(LJ n^4\) counting receipt in the indicator case, with no unscaled ray. The shifted prime law does not supply that early menu.

The [extended exact test](../experiments/check_support_shifted_overheight_old_phase.js) verifies 26,429 nonray ratio divisibility cases and 23 ray cases, including one with \(h>1\), for fixed pure and two fixed nonpure cubics. It also solves the old unknown-d analogue in the actual private p=5 octet at product \(1000000016000000063\), retaining the old p-depth. This does not establish an unrestricted off-diagonal bound.
