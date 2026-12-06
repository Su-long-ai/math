# Direct original pure-cubic octet receiver from six true score classes

**Pure cube \(E_8\) remains OPEN.** This is an unweighted positive cutoff in the entire original eight-root energy, without any old matching, conductor, assumed score lag, elliptic point equality or projection loss. It gives a necessary large-support condition for a counterexample; it does not bound the available class supports from above.

Write each original ordered octet as two true four-root transitions with the same oriented score difference \(t\), by grouping the four positive and four negative roots into two binary pairs each. In one transition let \(P=(x,y),Q=(X,Y)\in A^2\), \(a=x^3+y^3,b=X^3+Y^3\), \(t=a-b\), \(u=x-X,v=y-Y\). Use the true primitive direction \(W_0=p^3+q^3\), where \((u,v)=g(p,q)\), \(g>0\), \(\gcd(p,q)=1\). When \(W=u^3+v^3\ne0\), define its actual rational Vieta point \(R=\lambda P+(1-\lambda)Q\) and score \(S=b+\lambda t\) as in [the exact Vieta identities](https://github.com/Su-long-ai/math/blob/527c913fcaeccb4d87a3afebc6caf99ce3607d6c/notes/support-vieta-collinearity-norm-receiver.md). All these rational values have polynomial height; \([s]\) denotes the true rational cubic class of a nonzero \(s\).

## 1. The only global deletions needed

Positive exact binary sum scores have multiplicity \(L=M^{o(1)}\) by their nonzero sum factor. The zero lag therefore costs \(L n^4\). For each fixed nonzero \(t\), each of the following types of transition has only \(L\) actual realizations:

* \([a]=[b]\). Write both scores as \(d r^3,d s^3\) with the same positive cube-free integer \(d\), \(r,s>0\). Then \(d\mid t\), and the exact nonzero binary difference \(r^3-s^3=t/d\) admits only divisor-subpower many scales. Each exact score reads at most \(L\) actual rooted pairs. This also excludes proportional raw pair rays and swapped primitive rays.
* \(W=0\). The actual ordinary sums \(J=x+y=X+Y>0\) agree, and \(t=3J(XY-xy)\). Given \(J\mid t\), the nonzero product \((X-x)(J-X-x)=t/(3J)\) determines \(X,x\) up to divisor loss, then both other coordinates. In particular the first-root primitive direction is defined everywhere retained.
* \(W\ne0\) and \(S=0\). Since real pure cubes sum to zero only at opposite entries, \(R_x+R_y=0\). With \(J=x+y,J'=X+Y\), the true formula \(\lambda=-b/t\) gives \(aJ'=bJ\). Thus the physical positive quadratic norms \(x^2-xy+y^2=X^2-XY+Y^2=N\) agree and \(t=(J-J')N\). Choose \(N\mid t\) and apply the elementary binary positive quadratic norm divisor bound to both wholly genuine pairs.

Since there are at most \(n^4\) transitions in total, pairing these exceptional rows with the other side at the same exact \(t\) costs \(L n^4\) in the whole original octet count. No assumption of matching or root privacy is needed for this particular deletion.

## 2. Three supplied true classes read one primitive transition without its lag

First take the exact labels \([a],[b],[W_0]\). The uniform rational CM twist count proved in [the original Kummer matching support](https://github.com/Su-long-ai/math/blob/251cc868323f22010df4499cade5beee51d271a9/notes/support-native-matching-kummer-group.md#2-a-fixed-cubic-class-has-only-a-subpower-of-actual-scores-uniformly) gives \(L\) rational normalized pair points of polynomial height for each cubic class. Only its *rational shape count* is used, not the additional unique physical scale coming from the old matching there. Thus each supplied endpoint class specifies at most \(L\) primitive raw rays \(P_0=(x_0,y_0)\) and \(Q_0=(X_0,Y_0)\), respectively. The class of \(W_0\) gives at most \(L\) primitive **signed** directions \((p,q)\), by the same Fermat twist count on \(p^3+q^3=W_0\ne0\). Signs are allowed in that height count; actual primitive integral representatives are recovered up to at most the two signs.

With the rays and direction given, the actual raw scales \(k,\ell,g\) satisfy
\[
                  kP_0-\ell Q_0=g(p,q).
\]
The coefficient matrix has rank two because \(P_0,Q_0\) are independent; hence it fixes the primitive integer triple \((k,\ell,g)\) up to its permitted sign, and the four raw coordinates up to one common positive integer scale. No knowledge of \(t\) is used for this primitive receiver.

The alternative triple of genuinely measured labels \([a],[b],[S]\) also suffices. Here is the exact reason, including the potential extra primes shared with the **unknown** \(t\). Fix primitive endpoint rays from \([a],[b]\). Remove the common scale of the four raw coordinates, so their true remaining scales \(k,\ell\) are coprime. Set \(a_0=x_0^3+y_0^3,b_0=X_0^3+Y_0^3\), and define the two literal binary forms
\[
 W(k,\ell)=(k x_0-\ell X_0)^3+(k y_0-\ell Y_0)^3,\qquad
 T(k,\ell)=a_0 k^3-b_0\ell^3 .
\]
Their homogeneous resultant \(J\) is nonzero. At a common projective zero neither \(k\) nor \(\ell\) is zero. The identity
\[
 W-T=3k\ell(\ell L_2-k L_1),\qquad
 L_1=x_0^2X_0+y_0^2Y_0>0,\quad L_2=x_0X_0^2+y_0Y_0^2>0
\]
forces \(\tau=\ell/k=L_1/L_2>0\) even for a putative complex common zero. Then the actual real vectors \(P_0,\tau Q_0\) have the same positive score and their two differences are opposite because their cubed sum is zero. They have the same ordinary sum, so they are equal or swapped. This would give equal endpoint cubic classes on the original rays, already trimmed. The support of possible shared factors of the actual evaluated \(W,T\) on primitive scales is therefore contained in the fixed nonzero \(J\), using the two homogeneous resultant Bézout identities and \(\gcd(k,\ell)=1\).

The actual gap gcd \(g\) divides \(\det(P_0,Q_0)\ne0\): take determinants of the gap vector against each of \(P_0,Q_0\) and combine the coprime coefficients. Hence outside the now known, polynomial-height nonzero integer
\[
                              F=6J\det(P_0,Q_0)
\]
a prime \(r\mid W_0\) does not divide \(g\) or the actual \(t\). By the **literal** Vieta denominator cancellation, \(v_r(\lambda)=-v_r(W_0)\): in the primitive notation \(B=Xp^2+Yq^2\), a prime dividing \(W_0\) and \(3B\) would divide \(3t/g\), via the integer identity in [the direction denominator receiver](https://github.com/Su-long-ai/math/blob/aaa6db5e04bb95ff51c162e10d159b5b0f2fc8e6/notes/support-vieta-collinearity-norm-receiver.md#4-only-the-direction-denominators-support-is-needed-at-an-old-live-lag). Therefore \(v_r(S)=v_r(b+\lambda t)=-v_r(W_0)\). In particular every **nontrivial cubic-class prime** of \(W_0\) outside \(F\) occurs in the supplied \([S]\) support. Inside \(F\) there are only \(3^{\omega(F)}=L\) class choices, and the same bound applies to the given polynomial-height support of \([S]\). Consequently there are only \(L\) possible \([W_0]\), which gives the previous primitive receiver. This argument does not infer global dependence of the score classes; it uses a genuinely fixed resultant after the two endpoint rays have been read.

## 3. One exposed slot, six literal classes and the full original count

For two actual transitions of the same exact nonzero lag, their primitive shapes just obtained have signed nonzero lags \(t_1,t_2\). The ratio of their positive physical scales is forced by \(c_1^3t_1=c_2^3t_2\). Thus, if one actual nonzero slot is given, **all eight raw roots** are determined up to \(L\) choices from six supplied classes. One may use either \([a],[b],[W_0]\) or \([a],[b],[S]\) for either transition; in particular all six inputs can be the actual original four endpoint score classes and the two actual rational Vieta score classes.

For any such prescribed choice of six types, let \(\mathscr P\) be the squarefree product of primes having nonzero valuations modulo three in at least one of the six actual labels. Fix in advance one physical raw slot \(x\) and any polynomial-height nonzero integer forecast \(F(x)\) depending on that slot alone. If the product of the primes of \(\mathscr P\) outside the support of \(F(x)\) is at most \(Y\), there are at most \(Y\) possible residual support products. Given one, all six class values lie in a finite menu of size \(3^{6\omega(F(x)\cdot\text{product})}=L\). The one-root primitive receiver then counts the true octets. Thus the whole cutoff, with the globally paid exceptions, is
\[
                         \boxed{\ \ll L(nY+n^4)\ }.
\]
This is a count in **unrestricted original positive** pure-cubic \(E_8\); it has no exterior \(D\)-weight, late-name multiplier, co-bin penalty or dependence on an elliptic reduction. For example a hypothetical \(E_8>n^{5+\delta}\) forces the stated residual product to exceed \(n^{4+\delta-\epsilon}\) on all but a power-small fraction of actual octets for any fixed \(\epsilon>0\) in the polynomial height range. The forecast is not allowed to adapt to an unread row or unseen prime names. There is currently no sufficient bound on the remaining support products over the genuine excess, so this is a direct upper on a class-supported substock, not a proof of the unrestricted cubic statement.

[Exact regression](https://github.com/Su-long-ai/math/blob/0b94836afc1945d86f804310aeb6b831590c2690/experiments/check_support_original_six_vieta_classes.js) computes the actual endpoint-ray binary resultants, gap gcds, Vieta-score pole valuations and recovered primitive scale ratios on 1885 literal transitions, plus both native \(p=47,7691\) fixtures. It separately checks real exact holes with zero Vieta score, zero primitive direction sum and a swapped primitive ray. The subpower count itself uses the proved rational CM twist height count and the actual rank-two and resultant arguments, not finite sampling.

## 4. Five classes suffice; the four original classes alone give one-factor loss

A uniform elementary reader used here is the fixed-RHS diagonal binary cubic
\[
                  A k^3+B\ell^3=N,\qquad A B N\ne0,
\]
for any polynomial-height signed integral coefficients and actual unknowns of polynomial height. It has at most \(L\) actual integer solutions. One proof avoids any nonuniform curve estimate: multiply by \(A^2\). If \(\theta=\sqrt[3]{A^2B}\notin\mathbb Q\), take the norm of the algebraic integer \(Ak+\theta\ell\) in the real pure cubic field, giving \(A^2 N\) exactly. Principal ideals with that fixed nonzero norm have only divisor-subpower choices uniformly (at most three ideal primes above each rational prime). Within a principal ideal, the unit ratio is in a rank-one unit lattice. All actual embeddings are polynomially bounded and the nonzero fixed norm bounds the real embedding below by a reciprocal polynomial. The real-unit logarithms have uniform positive spacing: its single real log, in absolute value, is three times the unit height by the complex-pair norm relation, and bounded-degree Northcott plus Kronecker gives a uniform positive lower on any non-torsion unit height. Thus each principal ideal contributes \(O(\log M)\) times bounded torsion. If \(\theta\in\mathbb Q\) it is integral and the same equation is an exact nonzero sum of two integer cubes, handled by its linear divisor and quadratic factor. This proves the uniform bound with no fixed coefficient assumption.

It follows that **only one direction or Vieta class is needed**, in addition to the four actual endpoint score classes. The transition with its third class supplied has an already fixed primitive four-root shape with nonzero primitive lag \(t_0\), by §2. If the exposed root is in that shape, then its scale and true \(t\) are fixed, and the other two supplied positive endpoint primitive rays only need their scales in a diagonal binary equation with RHS \(t\). If the exposed root is instead on the other transition, one of its endpoint scales is given; the remaining two unknown scales (the scale of the known primitive four-root shape, and the other endpoint scale) satisfy the same kind of diagonal binary equation with RHS the known nonzero signed endpoint score. Either case costs \(L\). In particular the unrestricted \(L(nY+n^4)\) cut in §3 already holds for the five-label support of the four true endpoint classes and **either one** actual Vieta score class (\([W_0]\) on the same leg also suffices when it is the chosen label).

With just the four prescribed endpoint classes and one true exposed root, the four primitive rays are known up to \(L\), and the exposed slot fixes one scale. Choose any one additional endpoint scale with at most \(n\) options (each gives a distinct actual raw coordinate in \(A\)); the other two then obey a fixed-RHS diagonal binary cubic. If that RHS is zero, the corresponding two actual positive scores are equal, or it is an impossible signed sum of positive scores. Any repeated exact endpoint score costs at most \(L n^4\) already: choose that one actual pair and any one other pair, at most \(n^4\) choices, and read the repeated and remaining scores by the binary divisor bound and scalar relation. The full original cutoff for the **four endpoint cubic supports only** is consequently
\[
                                     \ll L(n^2Y+n^4).
\]
This is weaker in the exponent of \(Y\) than the five-label version but needs no Vieta information at all. No subpower claim is made for the genuine three-free-scale diagonal cubic surface with just one exposed slot.

Outside an additional \(Ln^4\) global trim, the four endpoint **classes are independent in** \(\mathbb Q^\times/\mathbb Q^{\times3}\), not just unequal. For any fixed nontrivial exponent word of length four, a single active class would require a positive sum of two positive cubes to be a cube, impossible by the classical exponent-three Fermat theorem. Otherwise fix the two other whole binary pairs and leave two active scores \(A,B\) free, so there are at most \(n^4\) initial choices. Their exact signed sum or difference is a fixed nonzero \(K\) after the repeated-score deletion. Off primes dividing \(K\) the actual two integer scores cannot both have nonzero valuation; off the additional fixed known class product the asserted exponent relation then forces their individual valuations to be zero modulo three. Thus their two exact cubic classes have only \(L\) possible values, uniformly in all initial data. For each, the real integer scales of the two actual scores satisfy the uniform diagonal binary equation above at RHS \(K\), then the actual two raw binary representations cost \(L\). Summing over the bounded exponent words proves the global claim. This establishes independence on the original, unconditioned *integer* excess, not a stronger local independence of their reductions.

## 5. Four endpoint classes only: actual popular-ray budget

The four-class result of §4 can be sharpened in the **unweighted original** count without any new label. For each oriented primitive positive ray \(\rho\) let \(m_\rho\) be the number of actual scales whose two coordinates both belong to \(A\). This is the true multiplicity of the raw ratio \(x/y\) in \(A^2\). Its second moment is the ordinary multiplicative energy of \(A\):
\[
 \sum_\rho m_\rho^2=\#\{(x,y,u,v)\in A^4:xv=yu\}\ll Ln^2,
\]
because a fixed nonzero product of actual integer roots has only divisor-subpower many representations. Consequently the set of actual ordered raw pairs on rays of multiplicity \(>K\) has cardinality \(\ll Ln^2/K\), for \(1\le K\le n\). This is a physical scale budget, not a bound on average over independent field residues.

Expose the fixed root slot and use only the four actual endpoint cubic classes as in §4, so all four primitive rays are known up to \(L\). If **at least one** of the three remaining rays has at most \(K\) actual scales, choose its scale at cost \(K\) and read both other scales from the fixed-RHS diagonal cubic. The usual repeated exact score exception is already \(Ln^4\). Thus a large early support forecast menu of size \(Y\) costs at most \(LnKY\) in this case. If none of the three unexposed rays is that light, choose their actual raw pairs directly in \((Ln^2/K)^3\) ways; the signed scalar equality fixes the remaining positive score and its binary divisor count gives \(L\) physical pairs. This latter bound does not assume anything about those records' support forecast. Hence the **four endpoint score classes only** cutoff is
\[
                  \boxed{\ \ll L\big(nKY+n^6/K^3+n^4\big).\ }
\]
For \(n\le Y\le n^5\) choose \(K\asymp(n^5/Y)^{1/4}\) to obtain \(\ll L(n^{9/4}Y^{3/4}+n^4)\); for smaller \(Y\) one may use the earlier \(L(n^2Y+n^4)\) bound. For a fixed nontrivial excess \(E_8>n^{5+\delta}\), the genuine four endpoint class support outside any polynomial-height one-root forecast must then exceed \(n^{(11+4\delta)/3-\epsilon}\) on all but a power-small fraction whenever that threshold is in the stated range. This needs no Vieta value, no actual lag input, and no late prime. For the claimed strength it is essential that **all three** remaining rays are heavy in the complementary branch (not merely that the exposed ray or one other ray is heavy).
