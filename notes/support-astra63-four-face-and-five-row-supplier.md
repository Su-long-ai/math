# Four genuine cube faces and five independent score readings on one original octet

**Status.** This supplies marked stock from an arbitrary genuine excess, not a fifth-scale upper bound. There is no low-fold or frequency-amplitude hypothesis. In the last variant the positivity is only for the properly averaged bank, not for each fixed tuple of distinct primes.

Let \(A\) be an ordinary \(T_8(C)/|C|^5\) ratio extremizer among subalphabets of an input, \(n=|A|\), \(T=T_8(A)\ge n^{5+\delta}\). Work at polynomial height in \(n\), as usual after discarding an \(M^\epsilon\) factor where necessary; \(L=n^{o(1)}\). Use the same depressed-odd integral score normalization as the [three-face supplier](https://github.com/Su-long-ai/math/blob/e298fb22dca7e36c9e640cf766125340167f440f/checkpoints/original-common-bank-exact-singleton-native-extremizer.md). All tests below are in addition to exact original integer conservation. The primes, score offsets, and roots are not replaced by periodic surrogates.

Put \(a_{ij}=f(x_{ij0})\), \(b_{ij}=f(x_{ij1})\), \(z_{ij}=a_{ij}-b_{ij}\) on one original octet indexed by \(i,j,k\in\{0,1\}\) with sign \((-1)^{i+j+k}\). Thus \(z_{00}-z_{01}-z_{10}+z_{11}=0\). An independent choice of prime \(p_j\asymp P_j\) is used for each of
\[
 t_1=z_{00}-z_{01},\quad t_2=z_{00}-z_{10},\quad
 t_3=a_{00}-a_{01}-a_{10}+a_{11},\quad t_4=-z_{01}-z_{10}.       \tag{1}
\]
The first three are usual cube faces, the fourth selects exactly the off-diagonal \(ij\) labels, with both layers retained. These are four linearly independent functionals restricted to the conservation hyperplane (use characteristic zero). Write
\[
 R=P_1P_2P_3P_4,\qquad H=\max(P_1P_2P_4,P_3P_1,P_3P_2,P_3P_4).
\]
Assume \(H\le n^{1+\delta-\varepsilon}\) and \(R\le n^{3+\delta-\varepsilon}\) for fixed slack \(\varepsilon>0\).

## 1. An honest fourth face

Use the four differences in (1) as exact marks \(p_j\mid t_j\). At fixed base angle and fixed pairs \(i,i'\bmod p_1,\ j,j'\bmod p_2\), put \(F=F_C\) for any actual \(C\subset A\), and \(F_{rs}(w)=F(\theta+i_r/p_1+j_s/p_2+w/p_3+(\mathbf1_{r\ne s})v/p_4)\), with \(i_0=i,i_1=i'\), and similarly for \(j\). Then the unnormalized joint count is the average in the outer variables, including \(v\bmod p_4,\theta\), of
\[
 \left|\mathbb E_{w\bmod p_3} F_{00}(w)\overline{F_{01}(w)F_{10}(w)}F_{11}(w)\right|^2.       \tag{2}
\]
Expansion and orthogonality first impose integer conservation at \(\theta\), then \(p_1\mid t_1,\ p_2\mid t_2,\ p_3\mid t_3,\ p_4\mid t_4\); opposite faces are equivalent by conservation. Keep \(i=i',j=j',v=0\) in (2), and then the \(w=w'\) terms in its nonnegative inner product. This gives \(T_C/(p_1p_2p_3p_4)\). Only (2) is asserted; no multilinear diagonal box Hölder for the twisted XOR graph is used.

Let \(J(C)\) be the resulting count weighted by \(p_1p_2p_3p_4\) and averaged over the full product bank (or any bank of positive relative density). There is an exact bound
\[
  T_C\le J(C)\ll L\big(T_C+H|C|^4+R|C|^2\big).                  \tag{3}
\]
For any particular nonzero integer reading the normalized influence of its prime is at most \(L\), by the divisor bound. If a face vanishes it and its opposite are two genuine scalar zero quartets, with at most \(L|C|^4\) choices. With one specified tagged slot this cost is \(Le|C|^4\), \(e=|D|/|C|\), by fixing each tag and using the signed binary divisor bound after one more root. The same bound handles every zero mask supported in \(\{1,2,4\}\) (product at most \(H\)), or containing 3 and at most one other face.

If \(t_3=0\) and at least two of \(t_1,t_2,t_4=0\), the \(z_{ij}\) are all signed copies of one \(h\); this is immediate by solving any two of the displayed homogeneous equations and the full conservation row. If \(h\ne0\), each physical vertical pair has at most \(L\) choices given \(h\) and one of the at most \(|C|^2\) true labels \(h\) may be chosen, or at most \(e|C|^2\) if a pair contains a tag. If \(h=0\), every vertical partner has at most three lifts, and \(t_3=0\) still requires one true zero quartet: the cost is \(L|C|^2\), or \(Le|C|^2\) by using the shore containing the tag. This proves (3) and its tagged zero-face error. In particular the allowed normalized product can approach \(n^{5(1+\delta)/3}\): take the three scales \(P_1,P_2,P_4\) near \(n^{(1+\delta)/3}\) and \(P_3\) near \(n^{2(1+\delta)/3}\), with fixed slack. Compare \(n^{3(1+\delta)/2}\) for balancing the three ordinary face marks.

## 2. The same alphabet and every singleton without mixed Hölder

Write \(s=|C|/n\). Maximize \(J(C)/s^{5-\eta}\) only over \(s\ge n^{-\kappa}\), where \(\eta\in(0,1/4)\) and \(0<\kappa\ll\varepsilon\). The errors in (3) are power-small compared with \(Ts^{5-\eta}\) on that domain. The lower \(J(A)\ge T\) and \(T_C\le s^5T\) therefore give a maximizing \(B\) of size \(m\ge n/L\) and \(T_B\ge T/L\).

For any nonempty \(D\subset B\) of relative size \(e\le n^{-\xi}\), with fixed \(\xi>0\), the zero-tag complement is admissible and contributes at most \((1-e)^{5-\eta}J(B)\). All words touching \(D\) with a zero face cost \(Le(Hm^4+Rm^2)=o(eJ(B))\). On the all-nonzero remainder, the normalized product-bank weight of each word is at most \(L\). Ordinary eighth-moment Hölder, with \(T_D\le L e^5 T_B\), bounds the at-least-two-tag part there by \(Le^{5/4}T_B=o(eJ(B))\). Subtracting these stocks yields \(\gg eJ(B)\) on exactly one tag, with every \(t_j\ne0\). The nonzero-score hypothesis on the tag and the repeated-root and strict-zero-subsum pruning of the previous three-face supplier apply directly: each all-nonzero true word has only \(L\) normalized weight, and those ordinary tagged estimates are power-small even at \(e=1/m\).

Bit flips permute the eight slots, sending each tested face to itself or its conservation complement. Thus \(\gg eJ(B)\) survives in **every individual specified slot**, for all tags in this density range, notably every singleton of nonzero score. This argument does not give constant-density tags or per-fixed-tuple simultaneously high counts. It is not necessary to assume a mixed norm for (2).

## 3. Split one ordinary face across the two true shores, increasing the rank to five

Take one further dyad \(q\asymp Q\), distinct from the first banks if desired. Fix one of the rows \(r=0,1\). In the inner expectation in (2), replace each factor in row \(r\) by its translate by \(u/q\), average in \(u\bmod q\), and average over \(q\) with factor \(q\) **before squaring**. The expansion uses independent \(q,q'\) in the two conjugate shores. It tests
\[
 q\mid d_a,\quad q'\mid d_b,\qquad d_a=a_{r0}-a_{r1},\quad d_b=b_{r0}-b_{r1}.        \tag{4}
\]
For \(r=0\), \(d_a-d_b=t_1\). For \(r=1\), it equals \(t_1\) as well, by conservation. Thus all six marked tests give five independent linear readings; there is one relation between the two binary readings and the old face. For both \(d_a,d_b\) to vanish as integers would force the old face \(t_1=0\).

The so-weighted bank average is still a square. Keep \(i=i',j=j',v=0\); for every \(u,w\) the resulting inner product is
\[
 |F(\theta+w/p_3+u/q)|^2 |F(\theta+w/p_3)|^2 \ge 0 .
\]
In each inner expectation, \(u=0\) cancels the factor \(q\) and furnishes \(|F(\theta+w/p_3)|^4\); keeping the diagonal in \(w\) proves the same baseline \(T_C\) after the original normalization. This does **not** lower bound each independently fixed \(q,q'\) tuple. With independent product weights the general upper is
\[
 J_5(C)\ll L\{T_C+Q|C|^2\sqrt{T_C}+Q^2(H|C|^4+R|C|^2)\}.     \tag{5}
\]
On the old-zero stock overpay by \(Q^2\). If every old face is nonzero there is at most one zero binary difference; a zero pair gives at most \(3|C|\) choices and the complementary six have \(I_6\le L|C|\sqrt{T_C}\). If all six readings are nonzero each normalized bank factor is divisor-bounded even if the independently sampled primes happen to coincide.

For the tagged error of a zero binary reading not containing the tag, fix the tagged root then bound its five remaining partners absolutely by \(I_5(B)\le L m^{3/2}T_B^{1/4}\). The zero pair and tag multiplicities give \(Le m^{7/2}T_B^{1/4}\). If the zero pair contains the tag, use \(Le m^2\sqrt{T_B}\). Consequently the singleton argument goes through provided
\[
 Q^2H\le n^{1+\delta-\varepsilon},\quad Q^2R\le n^{3+\delta-\varepsilon},\quad
 Q\le n^{1/4+3\delta/4-\varepsilon}.                             \tag{6}
\]
Here \(0<\delta\le 1+o(1)\) follows from the ordinary \(T\ll Ln^6\) bound. Retain the full product bank for the square, and average the two choices \(r=0,1\) before optimization to restore the exact slot-transitive symmetries; the two conjugate banks are identical as probability measures. The floors are small on \(c\ge n^{1-\kappa}\) as before. No sparse angular bands or score-fold hypothesis enters.

## 4. What these marks do not supply

For example, label the plus shore by \(000,011,101,110\). Then the \(t_3,t_4\) constraints prescribe the *same* sum of two negative-shore scores modulo \(p_3,p_4\), but with different offsets computed from the four plus roots; \(t_3-t_4\) is source-only. This is a CRT residue for a true target pair, not a small list of integer sums or a small list of actual target roots. Nor does weighted average support imply one selected native prime tuple serves all tags, or that the conjugate new banks may be thinned arbitrarily. An unconditional receiver stronger than the resulting natural stock size is not provided here.


## 5. Center both opposite pairs before the square: eight actual tests at total scale nearly \(n^{4(1+\delta)}\)

The zero binary terms need not be paid after optimization. For a fixed nonconstant integer polynomial \(h\) of bounded degree, use the **centered** independent bank operator
\[
 W(\alpha,\beta)=\mathbb E_{q\asymp Q}
 q\mathbb E_{u\bmod q}
 \sum_{\substack{x,y\in C\\ h(x)\ne h(y)}}
 e(\alpha f(x)-\beta f(y)+u(h(x)-h(y))/q).                       \tag{7}
\]
It is exactly a trimmed literal binary population; \(u/q\) is a genuine additive phase, not a changed input root. In (2) replace \(F_{00}\bar F_{01}\) and \(F_{11}\bar F_{10}\) separately by (7) with their corresponding pair of real angles. Use the same probability measure for the two row banks, but expand them independently before the outer square. Their conjugates on the other actual \(w\)-shore are two more independent draws. One now marks the original four faces (later made nonzero by pruning) and **all four actual horizontal opposite-pair readings**, each assigned its own prime \(q\). For \(h=f\) the marked linear rows together have rank five after true conservation; the point is four separate binary marks, not to increase the rank claim. More explicitly the four binary differences \(a_{00}-a_{01},a_{10}-a_{11},b_{00}-b_{01},b_{10}-b_{11}\), together with true conservation, generate \(t_1,t_3\); \(t_2,t_4\) add two independent rows. Choosing \(h(x)=x\) gives true raw, rather than score, matching in each of the four pairs.

At the retained outer diagonal \(i=i',j=j',v=0\), both row expressions are the same real number \(W(\theta+w/p_3,\theta+w/p_3)\). Their product is a square, regardless of the sign of \(W\). Further retaining \(w=w'\) after the outer square gives, in the original normalization, the lower bound
\[
 J_8(C)\ \ge\ \int_0^1 W(t,t)^4\,dt.                            \tag{8}
\]
For \(d=\deg h\), complete expansion on the retained diagonal gives
\[
 W(t,t)=\mathbb E_q q\left(
  \mathbb E_u \left|\sum_{x\in C} e(tf(x)+u h(x)/q)\right|^2
       -\sum_b\left|\sum_{x:h(x)=b} e(tf(x))\right|^2\right)
 \ \ge\ |F_C(t)|^2-O_d(Q|C|).
\]
The \(u=0\) term proves the inequality and the actual exact-equality term is at most \(d|C|\). On \(|F_C|^2\ge 2C_dQ|C|\), the integrand in (8) is at least \(|F_C|^8/16\); the complement has eighth mass at most \(O_d(Q^2|C|^2 T_4(C))\le LQ^2|C|^4\). Therefore \(J_8(A)\gg T\) whenever \(Q\le n^{(1+\delta)/2-\varepsilon}\). There is **no** division by \(\sqrt{P_3}\), no upper-tier hypothesis on \(|F|\), and no loss of a subpower amplitude band. The low-frequency clipping is only used to prove (8)'s lower; it is not substituted for exact count identities.

The four new binary readings are now forced nonzero on *every counted word*. Each therefore costs at most \(L\) in the normalized independent bank average, even on old zero-face strata. Unlike (5), no factor \(Q^2\) or \(Q^4\) is paid on any of those strata. An additional improvement is possible by taking \(A\) in one monotone injective score piece with all scores of one strict sign. This is without loss of fixed-power excess: partition into at most a fixed number of such pieces, use the \(L^8\) triangle inequality, and select a ratio maximizer in a retained piece. Its own \(\delta\) may be infinitesimally smaller. In this normalization \(h(x)\ne h(y)\) implies \(f(x)\ne f(y)\).

On \(t_3=t_1=0\) all four horizontal binary **score differences with the same orientation** must be equal, and centered stock forces this common value nonzero. The cost is \(L|C|^2\) or \(Le|C|^2\) with one tag. On \(t_3=t_4=0\), the four diagonal two-score sums \(a_{00}+a_{11},a_{01}+a_{10},b_{00}+b_{11},b_{01}+b_{10}\) all coincide. The common value is nonzero by the strict sign. Again the cost is \(L|C|^2\) or \(Le|C|^2\). Consequently one can **replace** \(H\) in (3) by
\[
 H'=\max(P_1P_2P_4,P_2P_3),\qquad
 J_8(C)\ll L(T_C+H'|C|^4+R|C|^2).                             \tag{9}
\]
For zero-mask support without \(3\), the product is at most \(P_1P_2P_4\). If it contains \(3\) and either \(1\) or \(4\), the cost is \(L|C|^2\) just proved; otherwise its product is at most \(P_2 P_3\). The same upper holds with tagged zero-faces as above. Outer bit flips permute paired rows/columns and swap the conjugate shores, and all new banks have the same law. Thus the maximizing argument in §2, now with baseline \(J_8(A)\gg T\), again gives every actual singleton and every power-small true tag in each sole tagged slot. All counted proper words still lie on the original integer equation.

With \(H'\le n^{1+\delta-\varepsilon}\), \(R\le n^{3+\delta-\varepsilon}\), and \(Q\le n^{(1+\delta)/2-\varepsilon}\), the weighted modulus product \(R Q^4\) can approach \(n^{4(1+\delta)}\) with fixed arbitrarily small slack: make \(P_2\) a small fixed power, \(P_3\) just below \(n^{1+\delta}/P_2\), and \(P_1P_4\) similarly just below \(n^{1+\delta}/P_2\). An all-nonzero tagged lower obtained this way is an average with the original normalized divisor weights. It does not say that the volume of possible true score vectors is divided by \(R Q^4\), nor that a variable prime bank can be treated as one modulus. A proof of the missing unconditional receiver or source-early secant menu is still required.
