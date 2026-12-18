# Repeated prime cells in the genuine singleton increment

18 December 2026 UTC. **Two positive subfamily bounds for the actual words \(pa+b=c+d\). No bound for generic singleton words or for S01 is proved.**

Use the [height-weighted prime increment](polylog-friable-energy-mellin-prime-increments.md), with \(2/3<\lambda<3/4\), top height \(V\), and frozen \(y\le C(\log V)^{3/2}\). At one actual height \(H\) and old palette \(B\), use \(p\in[P,2P]\setminus B\), \(a\in A(H/p;B)\), \(b,c,d\in A(H;B)\). All words in a comparison are literal equalities. A long prefix at exponent \(\sigma<1\) is the product of the beginning of the ordered list of the **actual** prime factors that first reaches \(H^\sigma\), with repetitions included. Its height belongs to \([H^\sigma,yH^\sigma]\); the quotient remains old and is bounded by \(H^{1-\sigma}\). Only use a prefix at slots where it exists (with the empty prefix allowed if \(H=1\)).

Throughout, the Rankin estimate with any fixed \(\epsilon>0\) gives
\(\#A(X;B)\le X^{1/3+\epsilon}V^{o(1)}\) for \(X\ge1\), uniformly in \(H,X,B\), since the logarithm of the frozen Euler product is \(O_\epsilon(y^{2/3-\epsilon})=o(\log V)\) for small \(\epsilon\). All powers \(P,y\) of fixed degree and divisor-menu losses at arguments \(V^{O(1)}\) are \(V^{o(1)}\). We report powers of \(H\) at the limit \(\epsilon\downarrow 0\); in each actual application take \(\epsilon\) fixed sufficiently small within the stated strict margin. This does not require \(y\) to be tied to the running height \(H\).

## 1. Repeated primes with fixed actual \(a,b\) and two shared prefixes

Write \(c=uC,\ d=vD\) with prefixes at \(\sigma,\nu\in(0,1)\), respectively. Count the original words admitting another prime \(q\ne p\) in the same actual \((a,b,u,v)\)-cell. For such a witness, subtract the actual word to get
\[
    ka=u j+v(D-D'),\qquad k=p-q\ne0,\qquad j=C-C',\quad |j|\le H^{1-\sigma}.
\]
The witness is used only to supply this necessary identity. Fixing a description will recover the original word; it is not necessary to enumerate the witness words.

* If \(ka-uj\ne0\), choose \(a,u,k,j\). The actual \(v\) is a divisor of the fixed nonzero integer \(ka-uj\). Choose \(p,D\) with \(D\le H/v\), then \(b\) lies in \(b\equiv vD-pa\pmod u\) and \(c\) is forced. The modulus need not be a unit modulus for the original residue. Put \(g=\gcd(vD-pa,u)\). For \(b=g b_0\) the progression has length parameter \((H/g)/(u/g)=H/u\) and unit residue modulo \(u/g\). If \(b_0>H/u\), extract from it an actual smooth prefix in \((H/u,yH/u]\), coprime to \(u/g\). Each such prefix gives at most one progression element, because its product with \(u/g\) exceeds \(H/g\). The small \(b_0\) are counted directly. Thus the progression costs at most \(V^{o(1)}(H/u)^{1/3+\epsilon}\), including when \(u/g=1\). The resulting power of \(H\) is \(2-\sigma-\nu/3+O(\epsilon)\).
* If \(ka=uj\), then \(u\mid ka\ne0\). Choose \(a,k\), recover \(u\) by a divisor menu, and choose \(p,C\le H/u,d\le H\); equality forces \(b\). The power now is \(1-\sigma/3+O(\epsilon)\). No gcd cutoff, private-support assumption or deletion of this branch is needed.

Both powers are below \(\lambda\) when \(2-\sigma-\nu/3<\lambda\) and \(1-\sigma/3<\lambda\). For example \(\sigma=\nu=.96\) gives \(.72\) and \(.68\). The statement only counts words with a genuine repeat; it does not say arbitrary cells have two receiving primes.

## 2. Three actual prefixes: pay every noncollinear cell

Use common exponent \(s<1\), and write \(b=wB_1,\ c=uC,\ d=vD\) with all three actual prefixes fixed in a cell indexed by \((a,w,u,v)\). At one fixed \(H\), examine its points \((B_1,C,D)\) from actual singleton words. If their affine span has dimension at least two, then **from any anchor** there are two words whose difference vectors from that anchor are linearly independent. Their primes need not be different: a right-hand side may legitimately be zero. The two identities are
\[
        -w\Delta B_{1,i}+u\Delta C_i+v\Delta D_i
                    =(p_i-p_0)a,\qquad i=1,2.
\]
Enumerate \(a\), the three primes and the six signed integer differences, each of the latter bounded in size by \(H^{1-s}\). Choose a nonzero \(2\times 2\) minor and enumerate the **one** remaining actual prefix. The two unknown prefixes are uniquely determined by the actual integer equations; retain only positive integral solutions with the required stock. Finally choose two true anchor cofactors and the last is forced by the anchor equality. This gives at most
\[
 V^{o(1)}H^{\,6(1-s)+(3-s)(1/3+\epsilon)}
        = V^{o(1)}H^{\,7-19s/3+O(\epsilon)}
\]
original words. The finite choice of minor is harmless. One may assign a deterministic witness and minor to each anchor; the recovered anchor is unique given the description, even if the word originally admitted many witnesses. The bound applies when \(7-19s/3<\lambda\); for \(s=.99\) the limiting exponent is \(.73\).

A surviving cell is contained in an affine line or a point. If it has two distinct receiving primes, parameterize the true integer points on its line as \(X_0+t e\) with \(e\in\mathbb Z^3\) primitive and \(t\in\mathbb Z\). Put \(A=-we_1+ue_2+ve_3\). Then \(A\ne0\), \(a(p-p_0)=tA\), and \(t\) is a multiple of \(a/\gcd(a,A)\). The primes in the cell lie in one actual progression of step \(|A|/\gcd(a,A)\), with at most one old triple for each prime in that cell. The direction and the modulus depend on the actual cell. This observation does not count the numerous cells that can have just one prime, or the remaining collection of lines.

## Relative payment and scope

Fixing a palette \(B\) gives simultaneous real words and the structural statements above. A positive count can also upper bound a subfamily of words and witnesses coming from different palettes by their common frozen full smooth stock, if the actual equalities, prefixes and common coordinates hold. This does not identify their old libraries in a signed estimate or infer a common witness from that enlargement.

Strictness of the exponents makes the \(H^{-\lambda}dH/H\) integral of each payable count \(V^{o(1)}\), uniformly in a palette and across the polylogarithmically many bands. In any cutoff order, fix \(\zeta>0\). Before \(M\) first exceeds \(V^\zeta\) the full log increment ledger costs at most \(\zeta\log V+O_\lambda(1)\), including the crossing by the one-sided Minkowski comparison in the increment note. Afterwards the cumulative loss from dropping either sector from the singleton log increment is at most \(V^{-\zeta+o(1)}\), by positivity and the common lower bound on the actual denominator. As \(\zeta\) is arbitrary, the deleted log cost is \(o(\log V)\).

In the complementary slices of the [height-product trim](polylog-friable-energy-singleton-height-product.md) all physical roots exceed \(H/P^\gamma\). Thus the required prefixes there exist whenever \(H^{1-\max(\sigma,\nu,s)}\ge P^\gamma\). Smaller heights are at most a fixed power of \(P\); their absolute contribution is \(V^{o(1)}\) by direct counting and costs the same \(o(\log V)\) in the ledger. Neither this compatibility nor the cellwise bounds show that enough general true singleton words have repeated long-prefix cells. The main proof remains open.
