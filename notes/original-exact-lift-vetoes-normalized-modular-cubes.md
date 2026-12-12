# Two exact lower-moment lifts veto modular cubes even with unrestricted raw high digits

**A necessary condition on the genuine near-six lowfold core, not the fifth-scale upper.** The point is to use a modular polynomial index chart, not a true short progression of the original integers. The two exact lifts below do not allow the high digits to correct indefinitely: the first possible correction is forced, and the next coefficient is nonzero.

Let \(f(x)=a x^3+b x^2+c x+e\) be fixed. Let \(p\) be a sufficiently large ordinary prime, \(d=ps\) with \(p\nmid s\), and consider actual integers \(x=r+dh\) in one fixed raw \(d\)-class. Let \(A_2=3ar+b\), and suppose \(p\nmid aA_2\). Fix an index degree \(g\ge1\). Assume the following **actual** lift holds for balanced signed words with at most \(2^{5g-1}\) of these roots on each side:
\[
 \Delta h\equiv\Delta h^2\equiv0\bmod d
 \quad\Longrightarrow\quad
 \Delta h=0,\qquad \Delta f(r+dh)=0.                              \tag{1}
\]
Here \(\Delta h^j\) denotes the difference of the sums of \(h^j\), not a power of the difference of sums.

Suppose selected original roots, all with the same \(h\bmod s\), are indexed by actual \(i\) with \(h(i)\equiv U(i)\bmod p\) for a degree-\(g\) polynomial \(U\) over \(\mathbb F_p\) with nonzero leading coefficient. Then their index set contains **no** \(5g\)-dimensional additive Boolean cube whose directions are all nonzero modulo \(p\). Corner labels are allowed to coincide; all actual roots needed at its corners must be present. The theorem applies to scalar modular indices and to a polynomial of an affine scalar reading on a vector index chart. For \(g=1\) there is no extra chart hypothesis if the index is simply \(i=h\bmod p\).

## 1. The two exact lifts make both Boolean functions low degree

Write \(k=5g\). On an allegedly live cube put \(i(z)=i_0+\sum_{j=1}^k u_jz_j\), \(z_j\in\{0,1\}\), where each \(u_j\ne0\bmod p\). Pick an integral degree-\(g\) lift of \(U\) on this cube and denote its Boolean polynomial by \(U_0(z)\). All Boolean polynomials are reduced in the ring \(z_j^2=z_j\); their multilinear representatives have integer coefficients when their values are integers. Let \(H(z)\) be the actual \(h\) evaluated at the cube points. On every face of dimension greater than \(2g\), taking the alternating sum gives \(\Delta H\equiv\Delta H^2\equiv0\bmod p\), by the degrees of \(U_0,U_0^2\); both also vanish mod \(s\) since \(H\) is constant there. The exact lift (1) therefore gives zero face differences for \(H\) and \(f(r+dH)\). Faces through the zero vertex already show
\[
 \deg H,\ \deg f(r+dH)\le2g.
\]
There is no requirement that the actual \(H\) agree with \(U_0\) at high digits. Write \(H=U_0+pW\), with \(W\) an integral Boolean polynomial of degree \(\le2g\). Coordinatewise divisibility of \(H-U_0\) at the Boolean vertices gives coefficientwise divisibility by the integer Möbius formula.

After removing the constant and linear terms of the true cubic and dividing by \(d^2\), we obtain an integral Boolean polynomial of degree \(\le2g\):
\[
 B=A_2 H^2+a p s H^3.
\]
In the following, products at their highest total degree mean their squarefree contributions (overlapping supports contribute only to lower total degree). Write \(U_g\) for the degree-\(g\) part of \(U_0\), and \(W_{2g}\) for the degree-\(2g\) part of \(W\).

## 2. First correction forced; second correction impossible

Reduce \(B\) modulo \(p^2\). Its degree-\(3g\) component must be zero, hence
\[
     \bigl(2 A_2 U_g W_{2g}+a s U_g^3\bigr)_{3g}=0
     \quad\text{in }\mathbb F_p .
\]
For any subset \(S_0\) of indices, write \(u_{S_0}=\prod_{j\in S_0}u_j\ne0\) mod \(p\). The degree-\(qg\) coefficient of \(U_g^q\) on \(S_0\), for \(|S_0|=qg\), is \((qg)! \lambda^q u_{S_0}\), where \(\lambda\) is the leading coefficient of \(U\). This follows directly by retaining the squarefree leading part of \(\lambda^q(\sum_j u_j z_j)^{qg}\). Thus, dividing each \(3g\)-set equation by \(u_{S_0}\), the normalized \(2g\)-subset coefficients \(W_{2g,T}/u_T\) have the same incidence sum on every \(3g\)-subset.

We use the elementary full rank of this incidence map on \(k=5g\) indices, valid for all sufficiently large \(p\). More generally at sizes \(t\le v\) with \(k\ge t+v\), subtract the constant vector to make all incidence sums zero. For any two positions \(x,y\), compare the equations on \(R\cup\{x\}\) and \(R\cup\{y\}\) for all \((v-1)\)-subsets \(R\) avoiding \(x,y\). The lower-order incidences of the differences \(w_{T\cup\{x\}}-w_{T\cup\{y\}}\), \(|T|=t-1\), are zero. Induction on \(t\) shows each difference is zero; adjacent \(t\)-subsets connect the entire index set, so all coefficients are constant and the sum equation makes the constant zero. The only divisors needed are nonzero fixed binomial coefficients. In particular the first correction is forced:
\[
     W_{2g}=\zeta (U_g^2)_{2g},\qquad \zeta=-a s/(2A_2)
                       \quad\bmod p .
\]
Now reduce \(B\) modulo \(p^3\) at degree \(4g\). All terms at orders \(1,p\) have degree at most \(3g\) already. At order \(p^2\) the degree-\(4g\) contribution must therefore vanish:
\[
 \left(A_2 W_{2g}^2+3as U_g^2W_{2g}\right)_{4g}
     = -\frac{5a^2s^2}{4A_2}(U_g^4)_{4g}.
\]
The right side is nonzero on every \(4g\)-subset for large \(p\). This is the contradiction. In degree three the constant \(-5\) cannot be tuned by replacing the high digits. The same local obstruction for a general fixed polynomial has coefficient \(s^2(f^{(4)}(r)/24-5(f'''(r)/6)^2/(4A_2))\) when \(A_2=f''(r)/2\) is a unit; the present global use is cubic.

## 3. Actual cardinality consequences

A finite set \(D_0\) in an abelian group with difference support of size \(V\) and no \(k\)-cube with all directions nonzero satisfies
\[
 |D_0|\ll_k V^{\,1-2^{-(k-1)}} .
\]
For \(k=1\) the bound is 1. For \(k>1\), every \(D_0\cap(D_0-u)\), \(u\ne0\), is \((k-1)\)-cube-free in the same sense, because adjoining the direction \(u\) would give a forbidden cube; repeated corner labels are harmless. Its difference support is inside \(D_0-D_0\). Sum \(|D_0\cap(D_0-u)|\) over all \(u\ne0\), which equals \(|D_0|(|D_0|-1)\), and induct.

In a true vector address chart it suffices that the affine scalar reading modulo \(p\) be injective on the actual selected addresses: a nonzero direction between actual addresses then reads nonzero. Apply the same estimate with the actual address difference support \(V\), e.g. \(V\le 2^R\prod L_j\) on an integer box of side lengths \(L_j\). For an index interval of length \(R'\le p\), use the actual integer difference set of size \(O(R')\); any nonzero direction between its live points is primitive mod \(p\). Thus each constant-\(h\bmod s\) layer on such a modular polynomial chart has at most \(O_g((R')^{\,1-2^{-(5g-1)}})\) actual selected points. This rejects a subpower-dense short **modular** chart even if the physical \(h\) addresses have unboundedly complicated higher digits.

With the index \(i=h\bmod p\) and \(g=1\), (1) implies this reading is injective on each layer with fixed \(h\bmod s\), by the one-root balance. The actual normalized modular palette must therefore satisfy \(|D_0-D_0|\gg |D_0|^{16/15}\). This latter necessary condition needs **no additional chart** but is not itself an inconsistency in the sparse range.

## 4. How the exact lift is supplied on a genuine near-six core

For orientation, let \(M=n^{2+o(1)}\), \(S=f(X)\), and assume \(|jS|\le n^{2+o(1)}\) for each fixed \(j\). Choose \(p\asymp n^\beta\) with fixed \(4/5<\beta<1\) typical, and \(m=n/p\). The [typical prime-power theorem](../checkpoints/original-typical-prime-powers-by-physical-extrapolation.md), using the true low-fold \(2S\), gives for the fixed balanced order needed above genuine kernels
\[
 |(\ell S-\ell S)\cap p^2\mathbb Z|\le m^2 n^{o(1)},\qquad
 |(\ell S-\ell S)\cap p^3\mathbb Z|\le n^{o(1)} .
\]
Choose a prime \(s=n^{o(1)}\), \(s\ne p\), not dividing any nonzero element of the latter finite integer kernel; available by real divisor counting. Set \(d=ps\). For a fixed \(d\)-class, \(\Delta h=dJ\) with \(|J|\le m^2 n^{o(1)}\); if also \(\Delta h^2\equiv0\bmod d\), then the genuine score difference is a multiple of \(d^2\) and
\[
       \Delta f/d^2\equiv f'(r)J \pmod p .
\]
Its left side is in \(s^{-2}\big((\ell S-\ell S)\cap p^2\mathbb Z\big)/p^2\bmod p\), a set of size \(m^2 n^{o(1)}\). For each possible nonzero \(J\) (whose range is \(o(p)\)) and each such value, the congruence for \(r\bmod p\) has at most two solutions. Thus at most \(m^4n^{o(1)}=p\,n^{-(5\beta-4)+o(1)}\) raw residue labels are bad, plus the bounded set of coefficient zeroes. On a good class \(J=0\); then \(\Delta f\) is a genuine multiple of \(d^3\), and the choice of \(s\) makes it zero. This proves (1). Padding balanced words by equal roots makes it enough to use one fixed \(\ell=2^{5g-1}\).

Typical \(p\) also has \(\sum_{r\bmod p}|\{x\in X:x\equiv r\bmod p\}|^2\le n^{2-\beta+o(1)}\) by true raw difference divisors and the prime average. Cauchy thus removes only \(n^{1-(5\beta-4)/2+o(1)}\) actual roots in the bad raw \(p\)-classes. This gives the cube veto on the surviving true raw classes; it does not supply a near-full low-dimensional modular index chart for an arbitrary such class.
