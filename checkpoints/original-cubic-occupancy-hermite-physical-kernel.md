# A one-modulus cubic occupancy theorem with entropy-size dimension loss

**Proved.** Let \(f\in\mathbb Z[X]\) have degree three, \(X\subset[-M,M]\cap\mathbb Z\), \(M\ge3\), and suppose, as in [the address-lattice theorem](original-physical-dual-sieve-near-log-rank.md), that \(X\) has addresses \(z_x\) in one translate of a symmetric convex body \(C\) in dimension \(r\), with differences in a lattice \(\Gamma\) and \(\pi(z_x-z_y)=f(x)-f(y)\) for a linear form \(\pi\) integral on \(\Gamma\). For **any** positive integer \(d\le M\) put
\[
 D_d=|\pi(\Gamma\cap C)\cap d^3\mathbb Z|,\qquad R=r+1.
\]
Count distinct integer readings, including zero, **on the unexpanded body**. Then
\[
 \boxed{\quad |X|\le d D_d
           \exp\!\left(O\left(R\log\left(2+
                  \frac{\log(3M/d)}{R}\right)\right)\right).\quad}              \tag{1}
\]
In particular the overhead is subpower for all \(r=o(\log M)\), regardless of any short kernel, height of the strides, or divisibility of \(d\). Thus if an arbitrary input admits such a chart of rank \(o(\log M)\) and cardinality \(B=|\pi(\Gamma\cap C)|\), then **one** \(d\le M^{o(1)} B^{1/3}\) with \(D_d=M^{o(1)}\) suffices for the sharp cube-root bound. More generally any \(d\) with \(dD_d\le M^{o(1)}B^{1/3}\) suffices. Every purported violation must supply many actual nonzero cubic multiples in the same body, at **every** affordable modulus.

In the previous proof the modulus was chosen to miss nonzero readings on a polynomial dilation of the body, then individual small linear characters were used. Here a finite hash removes short vectors while retaining equivalent addresses; a polynomial Gaussian sampling lemma supplies **whole powers** of dual forms, and integer-valued binomial columns cancel growth of those forms with degree. The separate problem of furnishing an inexpensive modulus for every such body is not assumed away. The unrestricted eighth moment remains **OPEN**.

## 1. A short-dual sampling lemma in every degree

Write \(\mathcal L^*\) for the Euclidean dual of a full lattice \(\mathcal L\) in dimension \(b\ge1\). If every nonzero vector of \(\mathcal L\) has length at least \(H\), then for each \(j\ge1\)
\[
 \operatorname{span}_{\mathbb R}\{(u\cdot Y)^j:
                  u\in\mathcal L^*,\ |u|\le C_1(b+j)/H\}
       =\mathbb R[Y_1,\ldots,Y_b]_j,                                           \tag{2}
\]
where the right side denotes homogeneous polynomials of degree \(j\), and \(C_1\) is absolute. Spanning by degree-one forms followed by taking their arbitrary products does not give the same conclusion about pure powers of **short** vectors.

By rescaling, take \(H=1\). It suffices to show that any nonzero real homogeneous polynomial \(P\) of degree \(j\) is nonzero at one such dual vector: a linear functional on the space of degree-\(j\) forms evaluates on the pure powers as a homogeneous polynomial in \(u\), nonzero for a nonzero functional by the multinomial identity. Take
\[
 G_t(y)=P(y)^2 \exp(-\pi |y|^2/t^2),\qquad t=A\sqrt{b+j},
\]
where \(A\) is an absolute constant to be chosen sufficiently large. In Gaussian \(L^2\) with density \(\exp(-\pi |y|^2/t^2)\), a directional derivative in any unit direction has norm at most \(\sqrt{2\pi j}/t\) on polynomials of degree at most \(j\). Indeed rotate to the first axis and use the orthogonal Hermite basis for that coordinate: with a standard Gaussian variable \(w\), the generating series \(\exp(wz-z^2/2)=\sum H_k(w)z^k/k!\) gives \(H_k'=kH_{k-1}\) and \(\mathbb E H_k H_l=k!\mathbf1_{k=l}\), by differentiating and multiplying the generating functions respectively. Rescale by \(w=\sqrt{2\pi}\,y_1/t\), then integrate the other coordinates.

Completing the Gaussian square in the Fourier transform (convention \(e(-v\cdot y)\)) gives
\[
 \widehat G_t(v)= e^{-\pi t^2|v|^2}
                  \int_{\mathbb R^b} P(y-i t^2 v)^2 e^{-\pi |y|^2/t^2}\,dy .
\]
The contour shifts are legitimate by Gaussian decay in each real direction for fixed imaginary shifts, or follow by differentiating the Fourier transform of a Gaussian. Taylor expansion and the derivative bound give
\[
 |\widehat G_t(v)|\le\widehat G_t(0)
       \exp(-\pi t^2|v|^2+2t\sqrt{2\pi j}\,|v|).
\]
For \(v\in\mathcal L\setminus\{0\}\) the exponent is at most \(-\pi t^2 |v|^2/2\) on taking \(A\) large. The shell \(m\le|v|<m+1\) contains at most \((2m+3)^b\) points by disjoint half-balls. Thus the absolute sum of nonzero terms is below \(\widehat G_t(0)/4\), both at \(t\) and at \(\sqrt2\,t\) with the corresponding main term. Poisson summation bounds \(\sum_{u\in\mathcal L^*}G_t(u)\) between \(3/4\) and \(5/4\) times \(\det(\mathcal L)\widehat G_t(0)\). The part with \(|u|>C_1(b+j)\) is at most
\[
 e^{-\pi C_1^2(b+j)^2/(2t^2)}\sum_{u\in\mathcal L^*}G_{\sqrt2 t}(u)
 \ \le\ \tfrac54 e^{-\pi C_1^2(b+j)/(2A^2)}2^{j+b/2}
                                     \det(\mathcal L)\widehat G_t(0)
\]
by homogeneity. For \(C_1\) sufficiently large this leaves positive mass, proving (2).

## 2. One extra address coordinate eliminates short vectors, including the genuine kernel

By [Milman's ellipsoid theorem, for instance Bobkov, Theorem 1.1](https://www-users.cse.umn.edu/~bobko001/papers/2011_Contemp.%20Math.On.Milman%27s.ellipsoids.pdf), there is a centered ellipsoid \(E\) for which each of \(E,C\) is covered by \(\exp(O(r))\) translates of the other. Indeed the cited volume bound \(|E+C|\le C_2^r |E\cap C|\) implies both covers by packing half-sized translates. The dimension-zero case is immediate from at most three roots per score. After an invertible linear map take \(E\) to be the Euclidean unit ball. Restrict to a translate of \(E\) containing \(\ge |X|\exp(-O(r))\) actual addresses, subtract one address from all of them to lie in \(\Gamma\), and work on its linear span. The addresses now have diameter at most two.

Fix a sufficiently large **absolute constant** \(H\), in particular \(H\ge 10\); increasing it later changes only absolute constants. Set
\[
 \Lambda=\{z\in\Gamma: d^3\mid\pi(z)\},\quad
 K_0=|\Gamma\cap\ker\pi\cap E|,\quad
 Z=|\Lambda\cap H E|.
\]
We have
\[
                   K_0\le Z\le \exp(O_H(r))\, K_0 D_d .                         \tag{3}
\]
To see the second inequality cover \(HE\) by \(\exp(O_H(r))\) translates of \(C/2\); use the two ellipsoid covers and the elementary fixed-dilation cover by half-balls. In each cell, differences from a representative of the points of \(\Lambda\) have readings among the \(D_d\) supplied values. Points of the same reading in \(HE\) differ by a kernel vector in \(2HE\), and a cover by translates of \(E/2\) bounds their number by \(\exp(O_H(r))K_0\). These arguments allow an arbitrary nonproper representation and do not require a global lower bound on nonzero \(\pi\).

Choose a prime \(Z<Q\le 2Z\). Each nonzero \(v\in\Lambda\cap HE\) is nonzero in \(\Lambda/Q\Lambda\); otherwise \(v/Q\in\Lambda\) and its first \(Q\) multiples and zero all belong to \(HE\), contradicting the definition of \(Z\). A random linear functional on the finite vector space \(\Lambda/Q\Lambda\) kills any such \(v\) with probability \(1/Q\). Hence there is a character
\[
             \chi:\Lambda\longrightarrow (1/Q)\mathbb Z/\mathbb Z
\]
killing none. Extend \(\chi\) to a character \(\widetilde\chi\) of \(\Gamma\) with values in \(\mathbb R/\mathbb Z\), for example by extending real lifts from a lattice basis of \(\Lambda\) linearly. No coprimality between \(Q\) and \(d\) is needed. Consider the lattice and reading
\[
 \Gamma'=\{(z,Hs):z\in\Gamma,\ s/Q\equiv\widetilde\chi(z)\pmod1\},\qquad
                 \pi'(z,Hs)=\pi(z).
\]
Here \(s\) is real; the kernel in the added coordinate is \(HQ\mathbb Z\), so this is a full lattice on the extended span of dimension \(b\le r+1\). On
\(\Lambda'=\{w\in\Gamma':d^3\mid\pi'(w)\}\)
we have \(s\in\mathbb Z\). If \(|w|<H\), then \(s=0\), so its old coordinate is killed by \(\chi\) and hence is zero. Consequently \(\Lambda'\) has minimum at least \(H\).

For each address \(z_x\) all \(K_0\) shifts \(z_x+k\), \(k\in\ker\pi\cap E\cap\Gamma\), preserve the actual reading. Their new vertical coordinates modulo \(HQ\) are pairwise separated by at least \(H\): a nonzero difference is an element of the old \(\Lambda\) of length at most two and cannot be killed by \(\chi\). Divide \([0,HQ)\) into \(\lceil HQ\rceil\) equal half-open intervals. Some interval thus realizes at least a fraction \(K_0/\lceil HQ\rceil\ge \exp(-O_H(R))/D_d\) of the roots under consideration, each with one chosen representative. These lifted addresses in \(\Gamma'\) have diameter at most five (horizontal diameter at most four, vertical at most one). This is the only place where the factor \(D_d\) is spent.

## 3. Taylor labels in vector form and integer-valued powers

Fix a raw residue class modulo \(d\) among the surviving roots, with representative \(x_0\). Write \(x=x_0+dh\), \(g_h=z'_x-z'_{x_0}\), with \(z'_x\) the chosen lifted address. Then \(|h|\le 2M/d\), \(|g_h|\le5\), and
\[
             \pi'(g_h)=F_2(h)+a d^3 h^3,\qquad a=\operatorname{lc}(f)\ne0 ,
\]
where \(F_2\) has degree at most two. There is a single vector \(w\) such that
\[
                       Y(h)=g_h-w F_2(h)\in\Lambda'.
\]
Indeed the quotient \(\Gamma'/\Lambda'\) identifies under \(\pi'\) with a subgroup generated by \(m\bmod d^3\) for a divisor \(m\mid d^3\) (including the zero group with \(m=d^3\)). Choose \(w_0\in\Gamma'\) with \(\pi'(w_0)\equiv m\bmod d^3\), and set \(w=w_0/m\). Then \(m\mid F_2(h)\), and the assertion follows by subtraction. In particular \(h^3\) is in the real linear span of \(1,h,h^2\) and the coordinates of \(Y\).

At the \(s_0\) distinct integers \(h\) in this class take the following integer evaluation columns for \(a_0,j\ge0\):
\[
               h^{a_0}\binom{u\cdot Y(h)}{j},\qquad
                   u\in(\Lambda')^*,\quad |u|\le C_1(b+j)/H,                   \tag{4}
\]
using just \(h^{a_0}\) at \(j=0\). Order by increasing weight \(a_0+3j\), at ties by **decreasing** \(j\), then arbitrarily. Retain independent columns greedily until rank \(s_0\), guaranteed by the Vandermonde. By (2) the leading forms at each \(j\) span all homogeneous degree-\(j\) forms in \(Y\). Lower binomial terms are covered at lower weight by induction. Thus no retained column has \(a_0\ge3\): replace a factor \(h^3\) by its expression in the previous paragraph. The terms of unchanged weight now have \(j+1\), hence occur earlier; all other terms have lower weight.

In the determinant of the retained columns, replace each column by
\[
                      h^{a_0}(u\cdot g_h)^j/j! .
\]
All corrections have lower weight, since \(wF_2\) has weight at most two and the binomial lower terms have lower degree. They therefore leave unchanged the original nonzero integer determinant. It is not necessary that the same \(u\) occur in the list at a lower degree, only the spanning property at that degree.

For \(j\ge b\), by \(j!\ge (j/e)^j\) the factor \(|u\cdot g_h|^j/j!\) is at most \((10e C_1/H)^j\). Take \(H\ge 10e C_1\exp(10)\). At all \(j\), the factor is at most \(\exp(O(b))\), by bounding the smaller degrees by terms of the exponential series at \(10C_1 b/H\). Let \(J=\lceil C_3(b+\log(3M/d))\rceil\) with an absolute constant sufficiently large. At most \(3\binom{b+J}{b}\) retained columns have \(j\le J\), by the dimension of the polynomial space. If \(s_0>6\binom{b+J}{b}\), over half of the columns have the exponential decay above. The permutation bound for the determinant is then at most
\[
           s_0!\,(2M/d)^{2s_0}\exp\!\big(O(bs_0)-5Js_0\big)<1,
\]
using \(s_0\le1+2M/d\), a contradiction. Sum the bound for \(s_0\) over the \(d\) residue classes, then use (3), the retained hash fraction, and \(\binom{b+J}{b}\le(e(b+J)/b)^b\). This proves (1), as \(b\log(2+z/b)\) increases with \(b\) for \(z\ge0\).

## 4. What this leaves for the scalar problem

For charts of rank \(o(\log M)\), even a **subpower** number of surviving cubic multiples at an affordable modulus is now harmless, rather than requiring a literal absence on a growing dilation. Equivalently, for any one such host supporting \(m\) true roots, every \(d\le m/M^\eta\) forces at least \(M^{\eta-o(1)}\) distinct readings in the original body divisible by \(d^3\). These requirements apply to the **same** host at all moduli. They also apply to a low-doubling host piece actually supplied by the [integer moment-ratio argument](original-cubic-image-fourth-and-global-eighth-saving.md) when its rank lies in range. A fixed-size covering by charts is not needed: one may sum (1) over the pieces, keeping the exact multiplicity loss.

There is no claim that the average divisor bound supplies a small \(D_d\). For example the elementary upper \(\sum_{d\asymp D}(D_d-1)\le M^{o(1)}B\) for polynomial-height readings only gives \(B/D\), not the needed cubic shrinkage. The previous missing-modulus construction supplies the sharp unconditional occupancy bound through rank \(o(\log M/\log\log M)\). This argument separates the remaining modulus problem from high-dimensional transference, short kernels and the number of integer Taylor columns; it does **not** solve that modulus problem for every larger rank or the scalar eighth moment.
