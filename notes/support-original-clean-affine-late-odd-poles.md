# Score-clean, four-moving-slot stars with late odd poles at the true native prime

**Boundary of a naming shortcut, not of the eighth-moment conjecture.** For every fixed \(0<\beta<1/10\), there are one-sign sets \(\mathcal A\subset[1,M]\), \(|\mathcal A|=n\), \(M\asymp n^2\), with one fixed old prime \(p\asymp n^{1+\beta}\) and one fixed nonzero literal lag \(t\), such that:
- a single complete true upper quartet \(X\) has \(\gg n\) true partners \(Y\) in that very lag, with all four slots moving and disjoint across the chosen partner quartets;
- the whole set is injective in signed raw **and signed cubic-score** residues at the actual \(p\) (count each physical root once); the original \(H'\), \(I\) are nonzero units there, and every edge is proper;
- on each selected edge a genuine packet \(Q_Y\) consists of sole off-lag poles of valuation \(-1\) in both \(H'\) and \(H'I\), \(pQ_Y>4M\), and the packets are pairwise coprime over these partners. Any one nonzero polynomial-height vocabulary chosen with \(X,p,t\) known can meet \(O(1)\) of the packets. A power-short dictionary of such integers cannot cover a fixed fraction of these partners;
- all eight participating roots are macroscopic (\(\asymp M\)), and for any given fixed \(\eta>0\) all pairwise gcds inside each octet can be required to be \(\ll n^\eta\).

One can also keep \(\gg n^2\) true edges in a bipartite physical stock at this one \(p,t\) (below the needed global excess). The construction has **exact** \(v_p(t)=3\), not \(1\) or \(2\). Indeed the final lemma shows this limitation for every score-clean primitive affine-line construction, not merely for the chosen coefficients. This strengthens the [Mahler star](support-original-fixed-lag-late-odd-poles.md) in raw/score cleanliness, disjointness and linear target size; it does not replace the hereditary supplier on the high-excess stock.

## Exact line and recut

Let \(\sigma=(+,-,-,+)\), and set
\[
 v=(1600,1587,484,243),\qquad b=(2443881,2508660,72660,1336500).
\]
Direct integer expansion gives
\[
 \sum_i\sigma_i v_i^3=\sum_i\sigma_i v_i^2b_i=
 \sum_i\sigma_i v_i b_i^2=0,\qquad
 c_0=\sum_i\sigma_i b_i^3=1195189757240774841 .
\]
For example one can first obtain the direction \(v\) from [Elkies' cubic parametrization](https://people.math.harvard.edu/~elkies/4cubes.html) at \((r,s,t)=(4,11,12)\) and use \(\prod_i v_i\) square to split the tangent binary quadratic; the displayed identities suffice without invoking the parametrization. Choose arbitrarily large \(p\equiv2\bmod3\) outside the fixed factors, set \(n=\lfloor p^{1/(1+\beta)}\rfloor\), and put \(W_i(z)=v_i z+p b_i\). Every \(W(z)\) has exactly the score \(t=c_0p^3\). Use
\[
    X=W(x),\qquad Y_z=(W_1(z),W_3(z),W_2(z),W_4(z))
\]
with \(x\asymp n^2\), \(p\nmid x\), and \(z\) in a translated interval of length \(S=\lfloor n/20\rfloor\) around \(2x\). The negative-slot exchange is a genuine exact recut. With no such recut a row's original numerator could share the same affine factor as the denominator, so the orientation is necessary.

In the notation of [the off-lag CRT receiver](https://github.com/Su-long-ai/math/blob/b10cad4b64039485a6822f3d5d98f70dcc10e200/notes/support-original-offlag-pole-gap-crt.md), write
\[
 \ell=a-b_{\rm raw},\ e=y-v_{\rm raw},\ r=A-B,\ s=Z-V,\quad
 D_1=\ell-r,\ D_2=e-s,\quad
 G=f(a)-f(b_{\rm raw})-f(A)+f(B),
\]
where \(X=(a,b_{\rm raw},y,v_{\rm raw})\), \(Y=(A,B,Z,V)\). Then \(H'=G(\ell e-rs)/(D_1D_2)\). Put \(j=a-y,\ k=b_{\rm raw}-v_{\rm raw},\ R=A-Z,\ S'=B-V\), \(C=f(a)-f(y)-f(A)+f(Z)\); the canonical word is \(I=C(j-R)kS'(k-S')(jk-RS')\). All these formulas are on the actual quartets and \(f(u)=u^3\).

The slopes at infinity of \((\ell,e)\) in \(x\) are \((13,241)\), and the slopes of \((r,s)\) in \(z\) are \((1116,1344)\). Thus \(D_1\asymp -x\) on the selected interval, where the notation means \(-D_1\asymp x\). At its rational zero \(z_0\) one has \(z_0/x\to\alpha=13/1116>0\). The leading scaled value of \(D_2(z_0)\) is \(241-1344\alpha>0\); that of \(G(z_0)\) is \(1600^3-1587^3-(1600^3-484^3)\alpha^3>0\); and that of \(C(z_0)\) is \(1600^3-484^3-(1600^3-1587^3)\alpha^3>0\). The remaining \(I(z_0)\) factors lead with \(1116-13\alpha,\ 1344,\ 241\alpha,\ 1344-241\alpha,\ 1116\cdot1344-13\cdot241\alpha^2\), respectively; all are nonzero. Here the shifts \(O(p)\) are \(o(x)\). Therefore the cleared numerators of \(D_2(z_0),G(z_0),I(z_0)\) are nonzero polynomial-height integers.

At \(p\), the four \(W_i(z)\) are precisely \(v_i z\), and cubing permutes \(\mathbb F_p\). The four base slopes are nonzero and distinct up to sign for all sufficiently large \(p\). The source always has four clean roots, and any fixed other root rules out at most eight parameters in either interval by linear congruences. The entire old \(H'\), \(I\) gate deletes \(O(1)\) target parameters per source, because \(D_1,D_2,G,\ell e-rs,C\) have their indicated nonzero leading coefficients modulo \(p\) for all large \(p\), and \(k\) is a fixed nonzero residue and the remaining \(I\) factors are nonzero polynomials. This enforces the real native words at \(p\); no new prime is being substituted for \(p\).

## Late, odd and overheight at the same fixed source

Include \(6\cdot1116\,\ell e t\) and the cleared numerators just checked in a single nonzero polynomial-height vocabulary. For any prime \(q>S\) dividing \(D_1(z)\) outside this vocabulary, \(z\equiv z_0\bmod q\), so \(q\nmid D_2(z)G(z)I(z)\ell e t\). At such a prime \(\ell e-rs\equiv \ell D_2\not\equiv0\bmod q\). Thus \(q\) is a genuine pole of \(H'\) and \(H'I\), with exact valuation \(-v_q(D_1)\). No \(q>S\) in the allowed set divides more than one \(D_1(z)\), since it would divide \(1116(z-z')\). Any extra nonzero polynomial-height integer, even chosen with the entire source and \(p,t\) known, contains \(O(1)\) primes \(>S\), and meets only \(O(1)\) target rows.

The elementary progression computation in the [Mahler proof, §2](support-original-fixed-lag-late-odd-poles.md#2-true-own-odd-poles-late-at-the-complete-source) gives the mean logarithm of the \(q>S\) part at least
\(\log(n^2)-\log S-O(1)=\log n-O(1)\).
For the finitely many fixed primes dividing \(1116\) first remove their common progression valuation; the remaining mean is \(O(1+\log n/S)\) apiece. If \(q^2\mid D_1\) with \(q>S\), then \(|D_1|=h q^2\) with \(h=O(1)\); for each such \(h\), the spacing of \(h q^2\) near \(|D_1|\asymp n^2\) is \(\asymp n\). In the interval of length \(1116S=O(n)\) there are \(O(1)\) such \(q,z\). Delete these \(O(1)\) rows and the bounded vocabulary conflicts. The maximum large-part logarithm is \(2\log n+O(1)\), so for every fixed \(0<\theta<\beta\), a fixed positive fraction of targets have a surviving product \(Q_z>n^{1-\beta+\theta}\). These \(Q_z\) have only valuation-one primes; \(pQ_z\gg n^{2+\theta}>4M\).

For pairwise gcds within one quartet, fixed nonzero determinants \(v_i b_j-v_j b_i\) imply every gcd divides \(p\) times a fixed constant, and the residue gate excludes \(p\). This applies to both shores. For a root \(X_i\) and one moving slot, consider the \(n^{o(1)}\) divisors \(d\mid X_i\) with \(d>n^\eta\). The congruence \(d\mid W_j(z)\) either has no solution or is one progression of pitch \(d/\gcd(d,v_j)\gg d\), so it hits \(O(1+S/n^\eta)\) targets per \(d\), altogether \(o(S)\). Thus every edge can retain the stated gcd gate.

Each retained target has only \(O(1)\) conflicts with other targets in signed raw residue (\(v_i z\) linear), also exactly the signed-score conflicts. Keeping a fixed proportion greedily gives the desired one-source star. To get the bipartite stock, let \(x\) independently range over a length-\(S\) interval around one \(x_0\asymp n^2\) and take the fixed target interval around \(2x_0\). All row bounds just proved are uniform. Make a graph on the two complete physical row lists: join rows if any physical roots collide up to sign modulo \(p\), and remove the \(O(1)\) rows with zero residues. This conflict graph has bounded maximum degree. The \(\gg n^2\) good edges do not join conflict neighbours. Select rows independently with probability \(1/2\) and keep selected vertices with no selected conflict neighbour. A good edge survives with constant probability, even with overlapping conflict neighbourhoods, and the output has no conflicts. Fix a realization with \(\gg n^2\) good edges. All roots across the stock are then globally signed-injective. In either version the total roots are \(<n\); pad with previously unused signed residues (also new signed-score residues by inert cubing), possible since \(p\gg n\). All participating roots are \(\asymp n^2\), and no asymptotic statement is made about unrelated extra original edges created by the padding.

## Depth obstruction for an arbitrary score-clean affine line

Suppose \(W(z)=u+zv\) is an integral affine line with primitive lattice direction \(v\), at a fixed exact nonzero cubic lag \(t\), and \(p>3\) divides \(t\). The coefficient identities reduce modulo \(p\) to
\[
                    \sum_{i=1}^4\sigma_i(u_i X+v_i Y)^3\equiv0 .
\]
If \(u,v\) have rank two modulo \(p\), their nonzero binary linear forms have at least two projective directions. The cubes of up to four distinct binary directions are linearly independent in characteristic \(>3\): change variables to avoid infinity and use the Vandermonde determinant. At a score-clean row all four forms are nonzero. Thus every direction in the sum has at least two slots, giving exactly two pairs, both with pairwise canceling signed scores identically. This contradicts signed score injectivity up to sign on an actual row. So \(u,v\) are proportional mod \(p\); since \(v\) is primitive choose an integer \(z\) with \(u+zv\equiv0\bmod p\). Evaluating the constant integral lag on this row shows \(p^3\mid t\). No nonsingularity, random residues or limiting genericity is used. This concerns score gates that exclude such paired cancellations; if signed raw injection alone is desired at split \(p\), the implication need not hold.

[Finite regression](https://github.com/Su-long-ai/math/blob/5dca4fac7d9fed6b3df6d592c55c49e19070a162/experiments/support_original_clean_affine_late_odd_poles.js): literal \(p=173\), \(x=347\), \(t=6188354324291432987417997\) of exact depth 3. Six disjoint physical partners pass **both** signed residue gates and both native words. Among their disjoint actual pole packets are \(\{89,364241\}\), \(\{107,829,4751\}\), \(\{18323003\}\) and \(\{421436881\}\). The finite test checks the affine identities, the native gates and the exact odd poles; the \(\gg n\) and critical-height assertions are asymptotic.

This construction excludes the inference “full source, native prime, clean residues, macroscopic roots and overheight odd pole support imply a short early menu” in the stated depth-three regime. Its lag stock is only quadratic; it provides neither a native signed lower nor a counterexample to the target scalar theorem, and does not cover dyads requiring shallow valuation or p below the specified size.
