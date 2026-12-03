# Two fixed CM curves carry the actual pure-cubic binary rainbow edges

**Proved.** Keep the four marked binary edges on the sixteen actual roots of the [native rainbow trace](support-native-target-voltage-rainbow-transverse-trace.md). For \(P(X)=X^3\), the old transverse primes may all be taken \(\equiv7\bmod12\), and each marked binary edge, on both upper and lower pairs, canonically gives a point on one of the **two absolute curves**
\[
 {\cal E}_\epsilon:\quad Z^2=X^3+432\epsilon X,\qquad \epsilon\in\{1,-1\}.
\]
One may keep exact order \(>n^\beta\) on all these eight points for any \(\beta<\eta\) on old cells \(N_t\ge n^{1+\eta}\), by pruning before the small-prime signed test. The old signed trace then has its original lower and normalizer at the reported scales. This is a replacement preserving the binary carrier, not a conversion to the [individual-chord curve \(E_b\)](support-native-rainbow-vs-four-individual-chords.md).

## 1. Map the actual marked quartet, without changing endpoints

Fix an old \(q\equiv7\bmod12\), an upper source pair \((x,u)\) and an upper target pair \((a,b)\). Their shared score \(C=x^3+u^3=a^3+b^3\) is here in \(\mathbf F_q\), and \(C\ne0\) by signed score privacy. Put \(S=x+u,\ s=a+b,\ L=S-s,\ Y=3(x^2+u^2-a^2-b^2)\), and \(K=(x-a)(x-b)(u-a)(u-b)\). Then \(S,s,K\) are units. If \(L=0\), the common score and common nonzero sum imply the same product, hence the same unordered pair, contrary to true root separation. So \(L\ne0\). We have exactly
\[
 Y^2=-3L^4+36K.
\]
The same statements hold for the two lower pairs because their common mod-\(q\) score is \(C-t\) and their old signed roots/scores are also private.

The fourth powers in \(\mathbf F_q^\times\) are precisely the squares since \(q\equiv3\bmod4\), and \(-1\) is a nonsquare. Choose the unique \(\epsilon=\pm1\) for which \(K/\epsilon\) is a fourth power. Choose \(\alpha^4=K/\epsilon\) deterministically as a function of \(K\); the two root choices differ by sign. The normalized actual point \((l,y)=(L/\alpha,Y/\alpha^2)\) satisfies \(y^2=-3l^4+36\epsilon\). There is a fixed \(A_0\in\mathbf F_q\) with \(A_0^2=-3\) since \(q\equiv1\bmod3\); for instance \(A_0=1+2\omega\) for a fixed primitive cube root. Set
\[
 X=2A_0(y+A_0l^2),\qquad Z=2A_0lX .
\]
The product \((y+A_0l^2)(y-A_0l^2)=36\epsilon\) shows \(X\ne0\). Direct substitution gives \(Z^2=X^3+432\epsilon X\), and the inverse on \(X\ne0\) is \(l=Z/(2A_0X)\), \(y=X/(2A_0)-A_0l^2\). In particular the order is independent of the sign of \(\alpha\), which replaces \(Z\) by \(-Z\). Reverse direction negates \(L,Y\) with \(K\) unchanged, and acts on the elliptic curve as translation by its fixed 2-torsion point \((0,0)\): writing \(g=432\epsilon\), the new coordinates are \((g/X,-gZ/X^2)\). Thus reversal can change the order by at most a factor two. One may enforce the threshold in both directions.

## 2. Actual inverse and small-order cut

For fixed source \((x,u)\) and a specified normalized elliptic point, its ratio \(m=y/l^2=Y/L^2\) is fixed. Expressing the second moment of a pair by its sum and cube score gives
\[
 x^2+u^2=(S^2+2C/S)/3,\quad
 a^2+b^2=(s^2+2C/s)/3,\quad
 m=\frac{S+s-2C/(Ss)}{S-s}.
\]
Therefore
\[
 \big[m(S-s)-S-s\big]Ss+2C=0 .
\]
This polynomial in \(s\) is nonzero because its constant term is \(2C\ne0\). There are at most two values of \(s\). For each, the target pair has product \((s^3-C)/(3s)\) and has at most two ordered possibilities. So a point on either one of the two fixed curves has at most four ordered target residue pairs. This remains valid over an algebraic closure on the stated live set. In each actual old \(q\)-mask, raw signed injectivity (the proof only needs raw injectivity here) lifts those residues to at most four actual target pairs. For fixed \(t\) their opposite binary score is an exact integer fixed by the first pair; the old divisor bound gives at most \(D=n^{o(1)}\) opposite actual pair lifts. For the lower-pair encoding this argument fixes the upper exact score instead. A subpower-size old mask library costs at most a subpower factor.

For either sign, \(q\equiv3\bmod4\) makes the nonzero terms of the sum of the quadratic character of \(X^3+432\epsilon X\) cancel under \(X\mapsto-X\). Thus \(\#{\cal E}_\epsilon(\mathbf F_q)=q+1\). Write its invariant factors \(d_1\mid d_2\). The full \(d_1\)-torsion is rational, so \(d_1\mid q-1\) by the Weil pairing, whence \(d_1\le2\). The only standard external input here is the nondegenerate Galois-equivariant Weil pairing; see [Sutherland, 18.783 Fall 2025, Lecture 23](https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec23.pdf), or the corresponding \(d_1\mid\gcd(d_2,q-1)\) level in [Howe, arXiv:math/0110262v1](https://arxiv.org/abs/math/0110262). For \(d\mid q+1\), the rational \(d\)-torsion has size \(\gcd(d,d_1)\gcd(d,d_2)\le2d\), so the union of points of order at most \(B\) has size at most \(2B\tau(q+1)\).

Fix a source vertex in the real graph and a retained \(q\). The absolute number of degree contributions whose upper or lower normalized point has order \(\le B\) is consequently \(n^{o(1)}B\), including the discrete mask library. The reverse orientation can be included with threshold \(2B\) using the 2-torsion translation. This counting statement remains on the same actual root bank and keeps the edge's original \(p,t,q\) and weight.

## 3. Pass the bound through the old positive graph and the old signed test

In a fixed root-scale \(q\)-bank (an interval with fixed proportional length, separate from the first prime bank), first restrict to primes \(\equiv7\bmod12\). The fixed-modulus prime number theorem gives a fixed positive fraction of that bank's prime count. The [transverse source](support-native-transverse-excess-at-typical-prime-pairs.md), including its sparse masks, works at density \(1-o(1)\) in that bank on the retained typical first primes; hence this restriction may be made before choosing a canonical actual \(q\)-mark with no fixed-power loss. We still use only genuine old marks. No additional congruence on \(h\) is imposed.

There are at most \(O(n)\) eligible \(q\)'s; at a source vertex, the degree removed across the entire bank for low order is at most \(n^{1+o(1)}B\). Take \(B=n^\beta\) for \(0<\beta<\eta\). On the same old high cells \(N_t\ge n^{1+\eta}\) of true edge density \(n^{-o(1)}\), the removal is a power-small proportion of the total edge count. Indeed the total removed is at most \(N_t n^{1+\beta+o(1)}\), versus \(\rho_tN_t^2\); no per-row lower degree is assumed. Keep the original vertex weights and physical phase formulas. Perform the target-only small-prime signed test on this remaining real graph, with its arbitrary edge mask and the original pad normalizer. The original argument then removes repeated roots/repeated \(q\)'s provided \(4\theta<\eta\) for small modulus size \(R=n^{\theta+o(1)}\). Thus **all** four retained edges have both real normalized binary points of order \(>n^\beta\) without paying any extra power in the signed trace bound. If instead pruning an already frozen frequency/trace without rerunning the lower argument, the direct bad-term comparison uses \(4\theta+\beta<\eta\); this is not needed for the pre-test construction. A prescribed **one-curve** twist at all edges is not forced. If useful the positive real part of the averaged trace may be partitioned into \(2^8\) fixed upper/lower twist words at constant cost, but the resulting word need not be constant.

## 4. Why a rationally telescoping vertex-point encoding is still missing

This does not furnish a rational \({\cal E}_\epsilon\)-point on each individual vertex whose differences yield the above voltage. Fix one nonzero source pair with \(x,u\ne0\) and \(x^3\ne u^3\). The target plane cubic \(a^3+b^3=C\ne0\) has genus one and \(j=0\). In characteristic \(q\equiv7\bmod12\) it is ordinary: its \(j=0\) Weierstrass form is geometrically a curve \(y^2=x^3+c\) with \(c\ne0\); the Hasse-invariant coefficient of \(x^{q-1}\) in \((x^3+c)^{(q-1)/2}\) is the nonzero term with exponent \((q-1)/3\) in \(x^3\). The two \({\cal E}_\epsilon\) are supersingular (above trace \(0\)). A nonconstant morphism from the target smooth cubic to either one would induce an isogeny of these elliptic curves, impossible between ordinary and supersingular curves. Equivalently the normalization above literally lives on a nontrivial degree-four Kummer cover \(\alpha^4=K/\epsilon\): the line \(a=x\) has a simple zero of \(K\) at \((x,\omega u)\) with all other factors nonzero. Thus no selection of its normalizing fourth root makes it a rational function on the unlifted vertex curve.

In fact this cover has geometric genus \(15\) under these source conditions. The four coordinate-line sections give eight simple zeros and two double zeros at \((x,u),(u,x)\); no other overlap is possible because \(x^3\ne u^3\). Each coordinate has a simple pole at each of the three points at infinity, so \(K\) has order \(-4\) there. The degree-four Kummer Riemann–Hurwitz contributions are \(8\cdot3+2\cdot2=28\), with no pole contribution. Its normalized map to the elliptic curve has degree at most four by the inverse above and \(\alpha=L/l\). This local geometry provides a route for correctly restricted same-group estimates, but it does not attach a common group law to the four *different* old prime fields. The old integer alternating \(h\)-identity concerns four cubic binary-score differences, not these normalized group points.

## 5. Actual regression

[The standalone regression](../experiments/check_support_native_rainbow_binary_cm_points.js) checks the maps, ratios, twist choices, and exact 2-torsion reversal on \(1{,}211{,}760\) signed-private directed binary equal-score cases across seven small fields. The maximal observed ordered target fibre is four. In a single actual sixteen-root pure-cube rainbow with \(p=4397,\ t=64723840\), the actual transverse marks are \((3271,1471,11047,1579)\), all \(7\bmod12\). The independently computed upper point orders are \((409,92,5524,395)\) and lower point orders \((1636,736,5524,790)\). The regression checks the old root/score privacy and original/recut live charts on every edge. Its upper twists are \((+,+,+,-)\) and its lower twists are \((-,+,-,+)\), consistent with not assuming one common twist orientation.

**Scope.** Fixed pure cubes and the real signed rainbow carrier only. The high-order conclusion is polynomial rather than near-\(q\) order for small target excess, uses two fixed absolute CM curves rather than the individually marked \(E_b\), and yields no arbitrary-input upper or main theorem.
