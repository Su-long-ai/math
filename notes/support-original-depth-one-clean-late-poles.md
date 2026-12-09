# The early-naming obstruction persists at a clean depth-one native prime

This short supplement strengthens the [first fixed-lag Mahler star](support-original-fixed-lag-late-odd-poles.md) in the native arithmetic gates. It is complementary to the [four-moving-slot affine star](support-original-clean-affine-late-odd-poles.md), whose score-clean version necessarily has native depth at least three.

Fix \(0<\beta<1/10\) and \(0<\rho<1/2\). There are positive sets \(\mathcal A\subset[1,M]\), \(|\mathcal A|=n\), \(M\asymp n^2\), a single complete actual source quartet, a prime \(p\asymp n^{1+\beta}\), and one exact nonzero \(t\) with **\(v_p(t)=1\)**, with \(\gg n^\rho\) true partners at that \(t\). Signed raw and signed cubic-score residues are globally injective at \(p\) (as functions of the physical set). These are proper edges of the original \(H',I\) charts. The target quartets share one genuine slot; their other three slots are all distinct across the retained rows. Each chosen edge has a pairwise-private off-lag packet of exact odd poles \(Q_z>n^{2-\rho-\epsilon}\) for any fixed \(\epsilon>0\) (with \(\rho+\epsilon<1\) if the overheight conclusion is desired). Thus \(pQ_z>4M\). A polynomial-height integer supplied by the full true source, native \(p\), and lag \(t\), before \(Y_z\) is known, can hit only \(O(1)\) of the packets. This is an actual pointwise obstruction, not a global stock with super-\(n^5\) energy.

## 1. A small two-decomposition identity

The two signed lists
\[
 A=(-43,-38,12,51),\qquad B=(14,13,-3,-17)
\]
have \(\sum A_i^3=0,\ \sum A_i^2B_i=9,\ \sum A_iB_i^2=-3,\ \sum B_i^3=1\). Therefore
\[
       \sum_i(A_i+B_i P)^3=(P-3)^3+27 .
\]
Set
\[
 X=(14P-43,\ 3P-12,\ 17P-51,\ 13P-38),\qquad
 Y_z=(3U(z),-3V(z),-3W(z),P-3),
\]
where \(U=9z^4,\ V=3z-9z^4,\ W=1-9z^3\). The positive roots in both quartets have the same genuine \((+,-,-,+)\) score \(t=(P-3)^3+27=P(P^2-9P+27)\). We use \(p\equiv2\bmod3\), \(P=Lp\asymp n^2\) with \(1\le L<p\); hence the true native depth is exactly one for all large \(p\). Signed raw values of the four source roots modulo \(p\) have magnitudes given by the absolute residues of \(-43,-12,-51,-38\), whereas the common target root has residue \(-3\). These are all distinct up to sign and nonzero for large \(p\), and the three other target slots are nonconstant fixed polynomials of degrees \(4,4,3\). Inside one row the potentially cancelling two quartics differ by \(9z\), not identically zero. A fixed signed residue eliminates \(O(1)\) \(z\)'s in any interval of length \(<p\). Cubing is a permutation at the chosen native \(p\), so signed-score cleanliness is identical to signed raw cleanliness here.

Use the genuine lag words as in [the exact off-lag CRT receipt](https://github.com/Su-long-ai/math/blob/b10cad4b64039485a6822f3d5d98f70dcc10e200/notes/support-original-offlag-pole-gap-crt.md). In its gap conventions
\[
 \ell=11P-31,\quad e=4P-13,\quad r=9z,\quad s=27z^3-P,\quad
 D_1=11P-31-9z,\quad D_2=5P-13-27z^3.
\]
The crossed score is \(G=f(a)-f(b)-f(A_z)+f(B_z)\), and \(H'=G(\ell e-rs)/(D_1D_2)\). In the literal \(I=C(j-R)kS'(k-S')(jk-RS')\), the fixed source \(k=b-v\) is \(26\bmod p\); \(C=f(a)-f(y)-f(A_z)+f(Z_z)\), \(j=a-y,\ R=A_z-Z_z,\ S'=B_z-V_z\). All \(D_1,D_2,G,C,\ell e-rs,I\) are nonzero polynomials modulo the real \(p\): \(G\) has degree 9 by \(U^3+V^3=1-W^3\), \(C\) has degree 12, and the four \(z\)-varying non-score factors of \(I\) have degrees \(4,4,4,8\) and nonzero leading coefficients. Thus all original native open gates delete just \(O(1)\) \(z\)'s.

## 2. Squarefree large factors even after freezing the native pair

Put \(S=\lfloor n^\rho\rfloor\) and use any one prescribed interval of \(S\) consecutive positive integers \(z\ll n^{1/2}\), fixed independently of \(p,L\). Initially take the whole rectangular pool of
\[
 p\in[n^{1+\beta},2n^{1+\beta}],\quad p\equiv2\bmod3,\qquad
 L\in[n^{1-\beta},2n^{1-\beta}],\qquad z \text{ in the interval}.
\]
The fixed-modulus [prime number theorem in progressions](https://kskedlaya.org/ant/chap-errorbounds2.html) gives \(\asymp n^2 S/\log n\) triples. Every \(p\) in this procedure is a genuine attached divisor of the physical \(t\).

There is a short reverse count for \(q>S\) with \(q^2\mid D_1\), **not** a squarefree-values asymptotic on an arbitrary short interval. Write \(D_1=hq^2\), \(h>0\). For fixed \((z,h,q)\) every native prime necessarily divides the one positive integer \(hq^2+31+9z=11pL\ll n^2\). There are \(O(1)\) bank primes above the stated lower scale, and each then determines \(L\). The entire bad count is therefore
\[
 \ll \sum_z\sum_{q>S}\frac{n^2}{q^2}\ll n^2 .
\]
It is \(O(\log n/S)\) of the original pool. Fix one true \((p,L)\) for which at most \(O(\log n)\) of the \(S\) targets have any such square factor; the source and true lag are now frozen. This exact divisibility average is why even a very small fixed \(\rho\) is allowed.

For this fixed source, \(|D_1|\asymp n^2\). The elementary progression estimate of [the original Mahler note, §2](support-original-fixed-lag-late-odd-poles.md#2-true-own-odd-poles-late-at-the-complete-source) gives an average large-prime logarithm at least \(2\log n-\log S-O(1)\) on the interval. Deleting \(O(\log n)\) rows loses \(o(\log n)\) in the mean. For \(\epsilon>0\), the maximum \(2\log n+O(1)\) then forces \(\gg S\) rows whose product of its primes \(q>S\) exceeds \(n^{2-\rho-\epsilon}\).

At the rational zero \(z_0=(11P-31)/9\) of \(D_1\), the three numbers \(D_2(z_0),G(z_0),I(z_0)\) are nonzero: scale \(z_0\asymp P\), so \(s\) of degree 3 dominates \(e=O(P)\); \(U^3+V^3\) of degree 9 dominates the source score \(O(P^3)\); \(U^3+W^3\) of degree 12 dominates the source in \(C\); and \(R,S'\) of degree 4 and their product of degree 8 dominate their corresponding source constants. The other \(I\) factor \(k=-10P+26\) is nonzero. Include their cleared numerators and \(6\ell e t\) in an early polynomial-height vocabulary. Every remaining \(q>S\) dividing a true \(D_1(z)\) has \(z\equiv z_0\bmod q\) and so \(q\nmid D_2 GI\ell e t\). At that prime \(\ell e-rs\equiv\ell D_2\), so \(v_q(H')=v_q(H'I)=-1\) on the square-free rows. All these prime sets are disjoint as \(z\) varies, since a common prime would divide \(9(z-z')\); any additional early polynomial-height vocabulary meets only \(O(1)\) of the rows. This yields the stated \(Q_z\), and in particular \(Q_z\) itself can exceed \(n^{1+\delta/2}\) if \(2-\rho-\epsilon>1+\delta/2\). That numerical scale does not supply the excess-stock hypotheses of the original theorem.

## 3. Physical set, gcd options, and boundary

The fixed source and fixed common partner root are clean; greedily keep a constant fraction of the admissible \(z\)'s, rejecting \(O(1)\) congruent-moving-slot conflicts per retained \(z\). Every kept complete edge then has eight distinct true roots. Since \(p\gg n\), pad the union to \(n\) with new signed raw (and hence signed-score) residues. The unpadded roots are positive and at most \(O(n^2)\).

If a lower root-height gate \(>n^{1+c}\) with fixed \(c<1/2\) matters, choose the \(z\)-interval near \(n^{1/2}\); all eight roots then satisfy the gate. This puts a large gcd in the two upper target slots: their common divisor is \(\asymp z\). Alternatively, for any prescribed \(\eta>0\) choose \(\rho<\eta\) and take \(z\) near \(S\). All pairwise gcds can then be kept \(\ll n^\eta\), but the small target slots no longer satisfy a macroscopic height lower bound. To see the gcd alternative, the source determinants are fixed nonzero integers and so bound pairwise gcds between its different affine forms; subtraction of fixed multiples likewise bounds each source gcd with \(P-3\). Among the three moving roots the only unbounded gcd is the first two, bounded by a fixed multiple of \(z\) by their explicit factors. For a fixed source root or \(P-3\), choose a divisor \(d>n^\eta\) in an \(n^{o(1)}\) list. The first variable is a constant times \(z^4\), the second a constant times \(z(3z^3-1)\) whose factors are coprime, and the third a constant times \(9z^3-1\). A congruence \(d\) dividing one of them is in \(n^{o(1)}\) CRT classes of pitch \(\gg d^{1/4}\): allocate prime powers to the coprime factors, and use at most three Hensel lifts per unit cubic away from 3. Thus each \(d\) affects only \(n^{o(1)}(1+S/n^{\eta/4})\) rows, for an \(o(S)\) total. The two optional gates are not claimed simultaneously on this family.

[Finite literal regression](https://github.com/Su-long-ai/math/blob/a6daf9c6dbbeaeed4ca4bf1a9c231f225258b4a6/experiments/support_original_depth_one_clean_late_poles.js): \(p=173,\ P=1903,\ t=6859000027\) at exact depth one, complete true source \((26599,5697,32300,24701)\); seven true partners satisfy both signed injections, both native words, and disjoint own simple-pole packets, for example \(\{1229\},\{23\},\{10433\},\{20857\}\). Counting the common partner slot only once in the physical set is essential. No nonprincipal lower, fully disjoint target quartet family at depth one, or original positive excess is inferred.
