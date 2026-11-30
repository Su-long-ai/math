# Weighted mean of the actual triple cube-class fibres

Let \(F(T)=T^3+kT\) be the fixed depressed cubic arising from \(P\), and suppose \(k\ne0\). On the fixed one-sign tail of \(3ax+b\), write the three **signed** depressed roots as \(X,Y,Z\). They are actual roots from the same \(n\)-element set, with signs fixed in each slot. Put
\[
 S=X+Y+Z,\quad D=(X+Y)(Y+Z)(Z+X),\quad
 L=F(X)+F(Y)+F(Z)=F(S)-3D .
\]
We count only \(D\ne0\). Put \(D=dV^3\) with \(d>0\) cube-free and \(V\) a nonzero signed integer, so \(F(S)-L=3dV^3\). All heights are polynomial in \(M\). The \(k=0\) nonzero-level norm argument and finite fixed-endpoint cuts are in [triple-pair-product-powerclass-cuts.md](triple-pair-product-powerclass-cuts.md). Constants below may depend on \(P,\eta>0\).

## 1. Weighted mean sufficient for the marked eighth moment

For any actual triple restriction and sign pattern, write \(r_d(L)\) for the number of triples and \(\mathcal E(r)=\sum_{d,L}r_d(L)^2\). For another sign pattern and/or restriction write \(r'_d\). Restore one actual endpoint to each triple, with the prescribed sign; let \(b,b'\) be their score counting functions of mass at most \(n\). The two four-root scalar scores agree up to a fixed sign-pattern constant (translate \(b'\) by it). The marked eight-slot count is
\[
 \sum_d\langle r_d*b,r'_d*b'\rangle
 \le n^2\big(\mathcal E(r)\mathcal E(r')\big)^{1/2}.
 \tag{1}
\]
This is Cauchy–Schwarz over all class/score pairs and Young's \(\ell^2*\ell^1\) inequality. It retains actual weights and allows repeated scores. An \(O(M^\eta n^3)\) **unshifted, same-class weighted sixth moment** for each sign pattern implies \(O(M^\eta n^5)\) in (1). A restriction involving both triples jointly does not automatically pass through Young, nor does a bound for one side alone suffice if the other energy is uncontrolled.

## 2. Congruence and plane-curve estimate

Put \(\Delta_L=-4k^3-27L^2\). Each prime dividing \(d\) gives at most three roots of the monic \(F(S)-L\) modulo that prime, even in singular reduction. At \(p^e\parallel d\) with \(p\nmid\Delta_L\), every root is simple and lifts uniquely modulo \(p^e\). Thus \(S\) lies in at most \(3^{\omega(d)}\) progressions of pitch
\[
 q_{\rm eff}(d,L)=\prod_{\substack{p^e\parallel d\\p\nmid\Delta_L}}p^e
                 \prod_{\substack{p\mid d\\p\mid\Delta_L}}p .
\]
Pitch \(\operatorname{rad}(d)\) always works. Higher powers can also be used at individual simple roots even when other roots at the same prime are singular.

Suppose \(|D|\le Y\); only \(d\le Y\) can occur. Choose one progression of pitch \(q\) and write \(S=s_0+qT\) with \(0\le s_0<q\). Every \((S,V)\) gives at most \(O(M^\eta)\) actual triples: enumerate the ordered signed factorizations of \(D\ne0\) into pair sums and recover the roots linearly. Over \(\mathbb C(T)\), the polynomial
\[
 F(s_0+qT)-L-3dV^3
\]
can factor as a polynomial in \(V\) only if its right-hand function divided by \(3d\) is a cube; a degree-three polynomial that is a rational-function cube is a constant times the cube of a linear polynomial. The depressed polynomial \(F(S)-L\) cannot have this form at \(k\ne0\). The invertible affine change preserves this property, so the plane curve is absolutely irreducible. Homogenization has no extra component at infinity since total degree is three.

Apply [Browning–Heath-Brown, formula (3)](https://arxiv.org/pdf/math/0506497) to primitive coordinates \((1,T,V)\) with sides \(1,\ O_P(1+M/q),\ O((Y/d)^{1/3})\). Both \(T^3\) and \(V^3\) occur, so the monomial parameter is at least the cube of the larger of the last two sides; either order of the latter coordinates is allowed. If one side is bounded, simply fix that coordinate and solve a nonzero cubic in the other. The count in the progression, including the divisor loss, is therefore
\[
 O_{P,\eta}\!\left(M^\eta [1+\min\{(M/q)^{1/3},(Y/d)^{1/9}\}]\right).
 \tag{2}
\]
An additional factor \(3^{\omega(d)}\) for the residues is absorbed by allocating a smaller internal epsilon. In particular \(q_{\rm eff}\ge M^{1-o(1)}\) costs subpower per label. The entire such part has \(\mathcal E(r)\ll M^\eta n^3\) because \(\sum_{d,L}r_d(L)\le n^3\).

## 3. Small-radical weighted energy

For each \(d\), over all levels \(L\), there are at most \(O_{P,\eta}(M^\eta(Y/d)^{1/3})\) actual triples with \(0<|D|\le Y\): choose signed nonzero \(V\), then factor \(D\). Use (2) at the radical pitch in \(\sum_Lr_d(L)^2\le\max_L r_d(L)\sum_Lr_d(L)\). This gives
\[
 \sum_{\operatorname{rad}(d)\le R,L}r_d(L)^2
 \ll_{P,\eta}M^\eta Y^{1/3}
      \big(R^{2/3}+M^{1/3}R^{1/3}\big),\qquad R\ge1.
 \tag{3}
\]
Indeed write \(d=a b^2\), where \(a,b\) are squarefree coprime, so \(\operatorname{rad}(d)=ab\). Dropping squarefreeness and coprimality for upper bounds gives
\[
 \sum_{ab\le R}a^{-1/3}b^{-2/3}\ll R^{2/3}\sum_{b\ge1}b^{-4/3},\qquad
 \sum_{ab\le R}a^{-2/3}b^{-1}\ll R^{1/3}\sum_{b\ge1}b^{-4/3}.
\]
At \(M\asymp n^2\), \(Y\ll_P M^3\), and \(R\le M^{1/2}\), (3) is \(O(M^\eta n^3)\). This covers all \(d\le M^{1/2}\), and also square-rich \(d>M^{1/2}\) with small radical.
More generally split at \(\operatorname{rad}(d)=M\): use pointwise subpower above this threshold and (3) below. This gives the all-class bound
\[
 \mathcal E(r)\ll_{P,\eta}M^\eta(n^3+Y^{1/3}M^{2/3}).
\]
In particular (1) gives the marked \(n^5\) scale at \(n\ge M^{5/9}\) with \(Y\ll_P M^3\), or at critical size if both triple products satisfy \(|D|\le M^{5/2}\).

Alternatively, for \(1\le R\le M\), (3) bounds the small-radical side by \(M^\eta Y^{1/3}M^{1/3}R^{1/3}\); pointwise (2) times the number of actual triples bounds the large-radical side by \(M^\eta n^3[1+(M/R)^{1/3}]\). Balance at \(R=(n^9/Y)^{1/2}\), clamped to \([1,M]\), to get
\[
 \mathcal E(r)\ll_{P,\eta}M^\eta
   \big(n^3+M^{1/3}Y^{1/6}n^{3/2}\big).
\]
At the lower clamp the second term dominates \(M^{1/3}n^3\); at the upper clamp it dominates the earlier \(Y^{1/3}M^{2/3}\). At \(M\asymp n^2,\ Y\ll_P M^3\) the resulting bound is \(M^\eta M^{19/12}=O(M^\eta n^{19/6})\). Equation (1) now gives \(O(M^\eta n^{31/6})\) for the entire marked same-class eight-slot count.

### Limited cancellation among individual pair-sum cube classes

For this branch take actual triples with pairwise distinct signed roots. Write their three nonzero pair sums as \(u_i=e_i t_i^3\) with \(e_i>0\) cube-free. Then \(\prod_i e_i=d c^3\) for some integer \(c\ge1\); prime by prime one has
\[
 v_p(c)\le\sum_{1\le i<j\le3}
 \min\{v_p(u_i),v_p(u_j)\}.
\]
In fact \(\sum_i v_p(e_i)\ge3\) requires some positive exponents in at least two slots, and reaching 6 requires all three exponents equal to 2. Thus small pairwise gcd product is one sufficient, not necessary, condition for small \(c\).

Restrict to \(c\le M^\delta\). At a fixed \(d\), enumerate \(c\) and the ordered factor allocations \(e_1,e_2,e_3\) at cost \(O(M^{\delta+\eta})\). One \(e_i\ge d^{1/3}\); its pair sum has \(O_P(M^{1/3}d^{-1/9})\) possible values. Choose one actual endpoint in that pair, fixing both endpoints. The two other pair sums, in their now-known classes, have a fixed nonzero difference between those endpoints. The pure-cubic norm bound yields only divisor-many possibilities for them. Thus all these triples at a fixed \(d\), over all \(L\), number at most \(O(M^{\delta+\eta}nM^{1/3}d^{-1/9})\). Combining with (2) and summing as above gives
\[
 \sum_{\operatorname{rad}(d)\le R,L}r_d(L)^2
 \ll_{P,\eta}M^{\delta+\eta} n M^{1/3}
 \big(R^{8/9}+M^{1/3}R^{5/9}\big).
\]
For the two sums the \(b\)-series after writing \(d=ab^2\) is \(\sum b^{-10/9}\) in both cases. At critical size \(R\le M^{3/5-(9/5)\delta}\) gives \(O(M^\eta n^3)\). In particular this reaches radical \(M^{3/5-o(1)}\) with subpower \(c\), beyond the unconditional \(M^{1/2}\) range.


### Square factor at a large prime, including bad Hensel reduction

Another weighted \(O(M^\eta n^3)\) branch at critical size consists of labels with some prime \(p\ge M^{1/2}\), \(p^2\parallel d\). Assign one such prime deterministically per label and split each fibre according to whether \(F'(S)\equiv0\pmod p\). Its square is at most twice the sum of the two squared pieces. The simple part has pitch \(p^2\ge M\), so (2) is subpower. For a critical actual triple, \(p\mid D\) implies that some pair sum vanishes modulo \(p\); the remaining actual signed root \(Z\) then satisfies \(S\equiv Z\pmod p\). Thus \(p\mid F'(Z)=3Z^2+k\). Remove the finitely many actual roots with \(F'(Z)=0\) by the known fixed-endpoint cuts in the eight-slot problem. The other eligible primes divide nonzero cubic-derivative values of actual roots, and form a list of size \(O_{P,\eta}(M^\eta n)\).

Write \(d=p^2 c\). If \(p\operatorname{rad}(c)\ge M\), the radical suffices. Otherwise use pitch \(p\operatorname{rad}(c)\) in (2) and total triples bound \(O(M^\eta(Y/(p^2c))^{1/3})\) at this \(c\). With \(R=M/p\) (the remaining case is empty if \(R<1\)), the radical summation above gives at this prime
\[
 O_{P,\eta}\!\left(
 M^\eta M p^{-2/3}[R^{2/3}+(M/p)^{1/3}R^{1/3}]
 \right)
 =O_{P,\eta}(M^\eta M^{5/3}p^{-4/3})
 \ll_{P,\eta}M^{1+\eta}.
\]
Summing over the actual derivative-prime list gives \(O(M^\eta Mn)=O(M^\eta n^3)\). With the small-radical and large-pitch branches, these restrictions are all separable for (1); a finite union is handled by the elementary square-sum inequality.

### A large supported divisor of one actual pair sum

Suppose the triple has a pair sum divisible by some positive \(q\ge M/\sqrt n\) with \(q\mid d\). More generally, one may require only \(\operatorname{rad}(q)\mid d\) and \(q\ll_P M\). In the divisor case there are \(\tau(d)\) potential \(q\)'s per label. In the more general case there are \(M^{o(1)}\): for any fixed small \(\sigma>0\), the number of positive integers at most \(C_PM\) supported on primes of a fixed polynomial-height integer \(N\ne0\) is at most
\[
 (C_PM)^\sigma\prod_{p\mid N}(1-p^{-\sigma})^{-1}
 = M^{\sigma+o(1)}.
\]
Here the logarithm of the product is \(O_\sigma(\sum_{j\le C\log M}j^{-\sigma})=o(\log M)\) since there are \(O(\log M)\) primes. This allows any deterministic choice of eligible \(q\) for each actual triple, not just one chosen from \(d\) alone.

At fixed \(d,L\), subdivide by \(q\), by the designated pair, and by the residue of its complementary root \(z\) modulo \(\operatorname{rad}(q)\). This has subpower cost: \(F(z)\equiv L\pmod{\operatorname{rad}(q)}\), with at most \(3^{\omega(q)}\) residues. The elementary square-sum inequality reduces to comparing two triples in the same bucket, so \(\operatorname{rad}(q)\mid z-z'\).

If \(z=z'\), fixing the first actual triple fixes the partner's two-root score. It is nonzero on the tail with \(D'\ne0\), since
\[
 F(x')+F(y')=(x'+y')(x'^2-x'y'+y'^2+k)
\]
and the second factor is positive after removing a fixed finite head. A nonzero score gives divisor-many two-root pairs (choose the pair sum from signed divisors, then solve a quadratic). This costs \(O(M^\eta n^3)\).

Otherwise choose \(z,z'\) in their actual roles, \(n^2\) choices. The radical of \(q\) divides this nonzero gap, so the same prime-support count (with \(N=z-z'\)) enumerates \(q\) at subpower cost. Write \(u=x+y,\ u'=x'+y'\) for the two nonzero multiples of \(q\), and \(s=x-y,\ s'=x'-y'\). The common score gives
\[
 3u s^2-3u's'^2=
 4(F(z')-F(z))-(u^3+4ku)+(u'^3+4ku').
\]
There are \(O_P((M/q)^2)=O_P(n)\) pairs \(u,u'\). For nonzero right side \(H\), multiply by \(3u\) to get \((3us)^2-9uu's'^2=3uH\). If \(uu'\) is a square, factor the difference of squares; otherwise use the norm in \(\mathbb Q(\sqrt{uu'})\). A divisor bound counts principal ideals of this nonzero norm. There are \(O(\log M)\) generators per ideal with both embedding magnitudes of polynomial height in the real quadratic case, by the absolute positive lower bound for unit logarithmic spacing in degree two; there are only finitely many units, uniformly, in the imaginary quadratic case. Linear independence recovers \((s,s')\). This costs \(O(M^\eta n^3)\). If \(H=0\), \(u,u'\) solve a prescribed nonzero difference of \(T^3+4kT\), since \(F(z')\ne F(z)\) on the tail. The factor \(u-u'\) and a quadratic give divisor-many \(u,u'\). Then choose one actual \(x\); the homogeneous conic leaves at most two \(s'\) and fixes the rest. This again costs \(O(M^\eta n^3)\). Dropping the class condition causes no extra label count, since the ordered triples determine \(d\) and \(q\) was explicitly enumerated.

Therefore the entire flagged weighted-six energy is \(O(M^\eta n^3)\), and (1) yields \(n^5\) for both sides flagged. A particular case is a prime \(p\mid d\) with \(p\ge M/\sqrt n\), automatically dividing some pair sum. This is \(M^{3/4}\) at critical size.

## 4. Elliptic route and the missing weighted input

At \(\Delta_L\ne0\), put \(B=3d\) and \(f(U,W)=B^2(U^3+kUW^2-LW^3)\). With \(z=BV\) an affine solution lies on the smooth plane cubic \(z^3=f(U,W)\). The degree-three map in [Bhargava–Elkies–Shnidman, Remark 25 and equation (16)](https://arxiv.org/pdf/1610.05759) goes to \(y^2=x^3-\mathrm{Disc}(f)/108\) (their reduced discriminant is \(-\mathrm{Disc}(f)/27\)). Here \(\mathrm{Disc}(f)=B^8\Delta_L\); scaling \(x,y\) by \(6^2,6^3\) and removing a sextic factor gives the integer Mordell coefficient
\[
  a=-432B^2\Delta_L .
\]
The image coordinates are generally **rational**, with denominators depending on \(V\), not automatically integral or integral outside a fixed small set of primes. The two quadratic étale algebras for the dual 3-isogeny descents are \(\mathbb Q(\sqrt{\Delta_L})\) and \(\mathbb Q(\sqrt{-3\Delta_L})\), independent of \(d\); use a class-group factor of 1 for a split algebra. [Cohen–Pazuki, Proposition 2.2 and Sections 3–4](https://arxiv.org/pdf/0903.4963), together with the elementary units/ideals/class-group exact sequence, give
\[
 3^{\operatorname{rank} E_a(\mathbb Q)}
 \ll_{P,\eta} M^\eta\,
 |\mathrm{Cl}(\mathbb Q(\sqrt{\Delta_L}))[3]|\,
 |\mathrm{Cl}(\mathbb Q(\sqrt{-3\Delta_L}))[3]|.
 \tag{4}
\]
Indeed the two descent classes have valuations divisible by 3 outside primes over \(6a\), by the norm-cube identity and disjointness of the two conjugate factors there after rational denominators are cleared. The resulting cube-class groups have size bounded by their 3-torsion factors times \(3^{O(1+\omega(6a))}\). The rank bound uses the product of the two descent-image sizes.

Image points on the sixth-power-free model \(E_{a_6}\) have polynomial coordinate heights, hence \(\widehat h\ll_P\log M\); [Voutier–Yabuta, Theorems 1.2–1.3](https://arxiv.org/pdf/1305.6560) give a lower bound \(\gg\log(2|a_6|)\) for non-torsion, with finitely many small coefficients included by a positive adjustment. Euclidean lattice packing in the Mordell–Weil lattice bounds the point count by a constant torsion factor times
\[
 (1+O_P(\sqrt{\log M/\log(2|a_6|)}))^{\operatorname{rank}E_{a_6}(\mathbb Q)} .
\]
The degree-three map has at most three geometric points per image, and actual triples over those points cost the earlier divisor factor. At \(|a_6|\ge M^\gamma\) for fixed \(\gamma>0\), subpower class-group factors in (4) thus give subpower fibres, uniformly over these \(d\) on a single level. For \(|a_6|\le M^\gamma\), even the elementary rank bound \(O(\log(2|a_6|))\) from descent and the quadratic class-number bound gives packing loss \(M^{O_P(\gamma\log(2/\gamma))+o(1)}\), arbitrarily small by fixing \(\gamma\) sufficiently small in terms of the desired epsilon.

This still needs a mean for class-group/packing losses against the **actual** weights \(N_L=\sum_d r_d(L)\), from an arbitrary \(A\). A mean over consecutive \(L\) is already a different estimate. [Evertse–Silverman, Theorem 1](https://ir.cwi.nl/pub/1788/1788D.pdf) applies to the superelliptic equation after localization at discriminant primes but contains a 3-rank factor for a field containing two roots. Homogeneous Thue bounds do not simply absorb \(kS\). The Mordell 3-isogeny average in Bhargava–Elkies–Shnidman treats all coefficients or suitable acceptable congruence families. [Alpöge–Ho's integral-point moments](https://arxiv.org/pdf/1807.03761) use full or positive-density ordered families, including marked-point variants. Neither supplies the required adversarial weighting on the thin parameter \(a=-432(3d)^2\Delta_L\).

## 5. Limits of the incidence inputs alone

Fixing two actual distinct signed roots and \(d\) leaves subpower choices of the third root even without a score condition. Strip the fixed nonzero pair sum from the cube class of the product; the two remaining factors have gcd dividing the fixed root difference. Each factor's cube class is therefore supported on the fixed residual class and the fixed root difference, giving subpower choices by prime factorization. Their difference is the fixed nonzero root difference; now the pure-cubic norm argument applies. Also, fixing \(S,S'\) with \(F(S)-F(S')\ne0\) gives divisor-many candidates for \(d,V,V'\) from \(F(S)-F(S')=3d(V^3-V'^3)\), and thus for the two actual triples. Equal products cost only \(O(M^\eta n^3)\) overall. The off-diagonal estimate \(O(M^\eta|\Sigma|^2)\), with \(\Sigma\) the true signed ordinary sumset, allows \(M^{2+\eta}\) at critical size, a factor \(n\) above the desired energy.

A finite model shows why those abstract incidence properties alone cannot close the gap. Take three disjoint roles \(\mathbb F_p\), \(p>5\). Define \(U=x+y,\ W=z,\ S=(U,W),\ L=x+2y+z\). For \(U\ne0\) set \(d=(L-2W)/U\), excluding \(d=0,1,2,4\). At fixed \(d,L\),
\[
 W=(L-dU)/2,\quad x=2U+W-L,\quad y=L-U-W .
\]
All three folds are injective in \(U\), so this size-\(p-1\) fibre is a matching. Any two roots and \(d\) pin the third by \(d(x+y)=x+2y-z\); any two distinct \(S\)'s pin at most one line \(L=dU+2W\). Both \(S\) and \(L\) are group-additive. Nonetheless \(\sum_{d,L}r_d(L)^2=p(p-4)(p-1)^2\asymp p^4\). This is not an integer cubic counterexample: \(S\) has two finite-field coordinates and \(d\) is not from a pair-sum product.

The genuinely missing portion includes intermediate radicals between the small radical and the large effective pitch, with no large prime, large square-prime factor, or low-height/rank certificate. These results concern the selected same-class eight-slot stratum, not a claim that the class is forced in an arbitrary collision.
