# Direct power and native-residue cuts on the actual three-versus-five residual

**The unrestricted scalar cubic eighth moment remains OPEN.** This prices subsets of the exact original residual \(m=f(x)-u\), not a native phase, and not the older triple pair-product label \(D\) or its adjusted label \(E\). Some restrictions below are deliberately independent of every native mark and of any prescribed rational cube class.

Work on the true integral cubic chart, \(A\subset[-O(M),O(M)]\), \(n=|A|\), \(L=M^{o(1)}\), \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(T_k=\int |F|^k\), \(T=T_8\). Write \(r_4(u)=[e(u\theta)]|F|^4\), \(r_3(m)=[e(m\theta)]F|F|^2\) and \(r_5(m)=[e(m\theta)]F|F|^4\). All are actual tuple multiplicities, not independently sampled model counts. Orient the original split as
\[
 u=f(a)-f(b)+f(c)-f(d)=f(x)-f(y)+f(z)-f(w).
\]
Then \(m=f(x)-u=f(y)-f(z)+f(w)\) and
\[
  r_5(m)=\sum_{x\in A}r_4(f(x)-m),\qquad
                 T=\sum_m r_3(m)r_5(m).
\]
The original divisor bound gives \(T_4\ll Ln^2,\ r_4(u)\le T_4,\ r_3(m)\ll Ln\) and \(r_5(m)\ll Ln^3\). For the possibly vanishing binary score in \(r_3(m)\), at most \(O_f(1)\) exposed single roots give it and each has \(O_f(n)\) two-root completions. One exact \(m=B\) always costs only \(Ln^4\).

## 1. A twist-free power-shift upper on those actual multiplicities

Let \(a\ge2\) be fixed. For one common integer center \(B\) of polynomial height, take any physical subset \(\mathcal H\) of labels
\[
       m\ne B,\qquad m=B+kq^a,\qquad
       q>0,\quad k\ne0.
\]
The pooled signed quotient vocabulary for \(k\) has cardinality \(H\). There is **no prime requirement on \(q\)**; it can be any actual integer root of a power divisor, and we may use all admissible \(q\)'s without preselecting a twist or a native prime. The class representatives for \(m/q^a\) need not be prescribed, let alone equal. Then the exact original count with residual in this set satisfies
\[
 \boxed{\quad \sum_{m\in\mathcal H}r_3(m)r_5(m)
     \ll L H T_4\sqrt T
     \ll L H n^2\sqrt T .\quad}                                   \tag{1}
\]

Here is the proof of the transfer to the actual weights. For each label choose one of its physical witnesses \((k,q)\). For different \(m,m'\) their exact difference \(D=m-m'\ne0\) satisfies
\(kq^a-lq'^a=D\). For each fixed pair \(k,l\), there are at most \(L\) solutions in the polynomial height window, by the uniform quadratic/higher norm argument in [the true chord power-difference graph](https://github.com/Su-long-ai/math/blob/c557be6c45b78043abb170e5d94bc28e09350721/checkpoints/original-cubic-spectrum-on-sublinear-prime-squares.md). This argument needs polynomial-height integers, not primality. Briefly, multiplying by \(k^{a-1}\) gives a norm of \(kq-\alpha q'\) where \(\alpha^a=k^{a-1}l\). If the polynomial has an irrational root, take it and use its nonzero field norm dividing \(k^{a-1}D\), followed by bounded-degree ideals and unit packing. Only the completely split quadratic case needs instead the explicit two linear factors. The element determines \(q,q'\) since \(\alpha\) is irrational. Thus each nonzero \(D\) has at most \(LH^2\) colliding physical pairs; the zero difference is exact equality of the *distinct* labels. Cauchy on each nonzero difference gives
\[
 \left\|\sum_{m\in \mathcal H}b_m e(m\theta)\right\|_4
       \ll L H^{1/2}\|b\|_2
\]
for arbitrary complex coefficients. Duality against \(F|F|^2\) and \(F|F|^4\) consequently gives
\[
 \|r_3|_{\mathcal H}\|_2\ll LH^{1/2}T_4^{3/4},\qquad
 \|r_5|_{\mathcal H}\|_2\ll LH^{1/2}T_{20/3}^{3/4}
           \ll LH^{1/2}T_4^{1/4}T^{1/2}.
\]
The last interpolation is ordinary Hölder between orders 4 and 8. Multiply by Cauchy to prove (1). Both marginal functions are the original arithmetic multiplicities, so the proof genuinely bounds their weighted collision, rather than asserting that the quotient count alone is the number of bad octets. It also works on a four/four split with the same bound, by applying the dual estimate twice at order \(16/3\) and then Hölder.

For \(q\ge P\) one can take \(H\ll (M^3+|B|)/P^a\) if \(B\) has the original score scale; one may also use the smaller actual occupied vocabulary. Thus \(\mathcal H\) is power-small compared with \(T\) whenever \(H\ll n^{(1+\delta)/2-\epsilon}\) and \(T\ge n^{5+\delta}\). In particular \(H=O(1)\) costs \(Ln^5\) by the unconditional \(T\ll Ln^6\). At critical \(M\ll n^{2+o(1)}\), parameterizing \(P=n^{1+\beta}\) with \(\beta\) near below \(\delta\) gives \((a+1/2)(1+\delta)>6\), exactly the stated range for the **residual \(m\)** (not the native lag in the earlier theorem). Since (1) needs no native linkage, \(P\) can also be larger when the actual power factor exists; e.g. all large composite cube divisors with \(q\asymp M\) have an \(O(1)\) quotient menu without specifying the individual twist. Several globally common translates may be summed; independent centers fitted to each \(q\) have no such norm-codegree guarantee.


### Whole translated arithmetic progressions, with no predicted members

The new [centered physical chord estimate](https://github.com/Su-long-ai/math/blob/4a4bc1097ce475fea73b025e689f1539a22ccbb8/checkpoints/original-centered-cubic-chord-progression-upper.md) gives a different useful receiver, not a statement about finding a progression. For a set \(U\) of residual labels, suppose its nonzero differences are covered by centered progressions of respective index lengths \(H_i\) and arbitrary strides. The matrix \(K=(r_2(m-m'))_{m,m'\in U}\), with \(r_2=[e(d\theta)]|F|^2\), has norm \(D_U\ll L(n+\sum_i H_i^{2/3})\) by Schur and that genuine cubic chord estimate. For \(B_U\) any trigonometric polynomial with support \(U\),
\[
 |\langle F|F|^2,B_U\rangle|^2
    \le T_4\int |B_U|^2|F|^2,\qquad
 |\langle F|F|^4,B_U\rangle|^2
    \le T_8\int |B_U|^2|F|^2.
\]
Duality then gives the direct original scalar price
\[
           \sum_{m\in U}r_3(m)r_5(m)\ll D_U\sqrt{T_4T}.
\]
In particular an arbitrarily translated AP of index length \(H\) has power-small cost whenever \(H\ll n^{(9+3\delta)/4-\epsilon}\) and \(T\ge n^{5+\delta}\); \(H\lesssim n^{3/2}\) gives the absolute \(Ln^5\) price. One such *entire* progression can be chosen globally after seeing the input. This proof requires actual coverage of all differences of \(U\), and does not freely merge different progressions by covering only the within-progression differences.

## 2. A genuine native residue equation when \(p\mid u\)

Use any bank of actual polynomial-scale primes with their true binary score collision count \(N_{2,p}\ll Ln\). The usual typical superlinear bank has this property by averaging nonzero exact score differences; the argument below is conditional only on being on such **actually typical** prime marks. No uniform assertion about an exceptional prime or about undisclosed primes is needed.

First consider the purely divisibility-marked subpopulation where the actual native prime \(p\mid u\) also divides \(m\). Then \(p\mid f(x)\), so every fixed true \(x\) with \(f(x)\ne0\) has at most \(L\) possible prime names. For each such \(x,p\), fix one more true right-side raw root. The other two true roots' scores have one prescribed sum or difference modulo \(p\). Cauchy on the actual score residue histogram gives at most \(N_{2,p}\ll Ln\) draws, irrespective of the prescribed residue. The resulting exact residual \(m\) fixes \(u=f(x)-m\), and the actual left four roots then have at most \(T_4\ll Ln^2\) realizations. Therefore this entire twist-free shared-native-prime branch costs \(Ln^5\). Finitely many true \(x\) with \(f(x)=0\) cost the same in the **unmarked** original record count by the trivial \(n^3\) right triples times \(T_4\), even if the same record could carry many redundant prime names.

More generally, after reading the two true right-side roots \(x,y\) choose any list of \(J\) nonzero primitive integer polynomials \(P_{x,y}\) of fixed bounded degree and polynomial-height coefficients, each satisfying \(P_{x,y}(f(x))\ne0\); the list is not allowed to see the native \(p\). If the actual native \(p\mid u\) has \(P_{x,y}(m)=0\bmod p\), then \(p\mid P_{x,y}(f(x))\), leaving at most \(L\) real primes per query. Primitivity ensures \(P_{x,y}\) is a nonzero polynomial modulo each such prime, so there are only a bounded number of admissible residues of \(m\). The previous binary collision argument gives \(Ln^5 J\) globally. This includes arbitrary shifts \(m\equiv c(x,y)\pmod p\) with \(c(x,y)\ne f(x)\); it also holds for any additional deeper congruences on the same prime. If \(P_{x,y}(f(x))=0\), the ordinary mod-\(p\) test is tautological, and a prime-dependent choice could force that problem even without literal equality. Neither is included.

## 3. Arbitrary composite common factors of the residual and original score

A version without any typical prime condition uses the **effective root modulus**. Suppose there is a true positive integer \(D\) dividing both \(m\) and \(u\); equivalently \(D\mid m\) and \(D\mid f(x)\). At a monic integral cubic chart put
\[
            R(D)=\prod_{\ell^b\parallel D}\ell^{\lceil b/3\rceil}.
\]
For any prescribed score residue modulo \(D\), the actual raw solutions lie in \(L\) residue classes modulo \(R(D)\). For each prime power, if four different occupied classes existed modulo \(\ell^{\lceil b/3\rceil}\), take one solution in each. Their order-three divided difference equals the leading coefficient one, whereas its Lagrange expression has strictly positive \(\ell\)-adic valuation (each numerator is divisible by \(\ell^b\), each denominator product has valuation at most \(3(\lceil b/3\rceil-1)<b\)). This is a contradiction. CRT finishes the asserted \(L\) classes. A fixed nonmonic leading coefficient only loses fixed factors, or one can first take the standard integral affine normalization.

For every nonzero genuine \(f(x)\) there are at most \(L\) candidate \(D\)'s dividing it, without selecting any from the true nested roots. For each such \(D\), choose two of the three real residual roots; the third has a prescribed score residue and costs \(L(1+M/R(D))\), and the left side costs \(T_4\). It follows that the entire collection where *some* true common divisor satisfies \(R(D)\ge M/U\) costs \(Ln^5(1+U)\) on the original records. The finitely many \(f(x)=0\) cases are handled as in the preceding section. This includes arbitrary composite \(D\), any signs and arbitrary native markings, or none. For a fixed depressed nonpure cubic, the sharper square-root effective modulus on the good primes from [the raw projection audit](https://github.com/Su-long-ai/math/blob/6a90c73d5c4caeee8c5944e878f079f44383d63a/notes/support-higher-prime-power-raw-pair-norm-and-critical-restoration.md) can be substituted with its stated bounded loss at the fixed bad primes.

The unmarked bounds (1) and this composite factor receiver do not say that the residuals in an excess carry any large power divisor, share large factors with \(u\), or are in the native residue envelopes of Section 2. The weighted collision of genuinely dispersed, mostly power-free residuals is still open. In particular, [Browning–Wilsch](https://research-explorer.ista.ac.at/download/20249/20281/2025_SelectaMathematica_Browning.pdf) supplies distinct examples/heuristics for fixed three-cube surfaces, not a bound against the actual \(r_5\) weights, and [Lai–Wu v1](https://arxiv.org/html/2611.32210v1) keeps the extra exact raw linear coordinate in its improved moment. Neither yields an unrestricted bound on this scalar residual.
