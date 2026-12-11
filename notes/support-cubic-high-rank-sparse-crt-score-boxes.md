# Actual cubic occupancy of heterogeneous and sparse-CRT high-rank score boxes

The unrestricted eighth moment is open. Here the side lengths may all be equal and the rank may grow. The generators can all have the same real scale and need not give any positional representation in any single integer base. The arithmetic premise is an actual sequence of moduli with sparse coefficient exposure. A separate generic-stride statement below needs no divisibility premise, but is not a worst-case result.

Let \(f\in\mathbb Z[X]\) be a fixed cubic, take actual raw integers \(|x|\le M\), and write \(M^{o(1)}\) for bounds with an arbitrarily small height exponent. The score host is
\[
 P=c+\sum_{j=1}^r w_j I_j,\qquad I_j\text{ an integer interval of cardinality }L_j.
\]
Write \(V=\prod_j L_j\) for coefficient volume and let a raw interval containing the roots being counted have length \(H\ge1\) (or sum over a fixed number of such intervals).

## 1. Two sequential modular hypotheses, including nontriangular CRT supports

Take integers \(b_i\ge2\), \(B_k=\prod_{i=1}^k b_i\), \(B_0=1\), \(b_*=\max(2,\max_i b_i)\), and assume the final \(B_\ell\le M^{O(1)}\). Use either hypothesis below.

* **Heterogeneous triangular generators.** There are \(r=\ell\) factors; \(w_i=B_{i-1}u_i\) for arbitrary signed \(u_i\in\mathbb Z\), and \(L_i\le b_i^\sigma\) for a common \(0<\sigma\le1\). In particular, the factors may share primes or be pairwise coprime. Put \(G=\prod_i\gcd(u_i,b_i)\); the intended unit version has \(G=1\). Actual generators need not divide one another and may contain substantial upper parts. There are no initial seed digits.
* **Independent CRT factors with a sparse exploration.** The \(b_i\) are pairwise coprime (each can be composite). In the chosen order, read the support \(E_i=\{j:b_i\nmid w_j\}\) in stage \(i\). After seeding a prescribed set of digits of total volume \(V_0\), each stage introduces at most one previously unread coordinate \(j(i)\). If it introduces one, assume \(L_{j(i)}\le b_i^\sigma\), and put that stage's factor of \(G\) equal to \(\gcd(w_{j(i)},b_i)\). No fresh coordinate requires no factor in \(G\). No restriction is imposed on the coefficients of previously read positions in this stage.

Then in both cases susceptibility to actual prime-power singularities still gives the bound
\[
 \boxed{\quad
  \#\{x\text{ in the raw interval}: f(x)\in P\}
     \ll_f M^{o(1)} V_0 (b_* H)^\sigma G^{2\sigma/3}
 \quad}                                                     \tag{A}
\]
where \(V_0=1\) in the triangular case. A coordinate never introduced on the CRT branch is harmless: its score contribution is divisible by the whole \(B_\ell\). If such coordinates do exist, (A) as stated requires \(B_\ell\) already to give raw pitch above \(C_f H\) on every admissible critical chart; the sufficient simple condition \(B_\ell^{1/3}>C_f H\) is enough. Otherwise require that every genuine coordinate has been introduced; this is the standing hypothesis when using dummy read stages after the given chain.

In particular let the \(E_i\) form a path, cycle, or a connected graph (positions as vertices, factors as edges), and order a rooted spanning tree exploration first. One seed digit suffices, because every tree edge introduces one new vertex; the remaining edges introduce none. The new-coordinate unit condition is as stated for each edge's chosen orientation. For a cycle this cannot in general be made triangular on the original generators: each modulus genuinely sees two adjacent coordinate positions, and no coordinate is supported at just one modulus. The final closing edge need not fix a new digit. No rectangular product assumption on the set of actual roots is used.

**Critical volume consequence.** Put \(\Delta=\sum_j |w_j|(L_j-1)\). For any translate a cubic's inverse image of an interval of length \(\Delta\) has \(O_f(1)\) components, each of length \(O_f(1+\Delta^{1/3})\), by the third finite difference. Thus we can use \(H\ll_f \min(M+1,1+\Delta^{1/3})\). On a specified real high monotone shell the smaller aperture \(1+\Delta/\inf|f'|\) is also available. In particular, if \(V=B_\ell^{\sigma+o(1)}\) for fixed \(\sigma>0\), \(\Delta\le B_\ell M^{o(1)}\), and \(b_*,G,V_0=M^{o(1)}\), (A) gives \(M^{o(1)}V^{1/3}\). On \(M\asymp n^2\), \(V=n^{2+o(1)}\), this is \(n^{2/3+o(1)}\), excluding \(n\) actual scores.

For a genuinely nonpositional example choose \(r\) distinct primes \(b_i\) in a dyad comparable to \(L^3\), with \(L\to\infty\) and \(r\to\infty\) slowly enough for this bank. Prescribe, at modulus \(b_i\), the score coefficients \(1,L\) on the cyclic neighboring positions \(i,i+1\) and zero on the remaining positions. CRT realizes all \(w_j\) in \([B_\ell,2B_\ell)\); they have comparable real sizes. With \(I_j=[0,L)\), the representation is proper because the residue \(a_i+L a_{i+1}\) lies in \([0,L^2)\) and reads both actual indices. These are all equal widths, \(\sigma=1/3\), \(V=L^r\), with \(\Delta\ll B_\ell rL\). For \(r,L\) such that \(b_*,rL=V^{o(1)}\), this is the critical power gain above. Arbitrary prime-power factors of comparable total size work as well if they are relatively prime across edges. This construction supplies hosts, not a theorem saying arbitrary small-doubling containers have sparse supports.

### Proof of (A)

Use the actual good/bad-prime charts in [the earlier common-radix receiver, §§1 and 3](https://github.com/Su-long-ai/math/blob/0b0b0253/notes/support-score-prime-power-digital-occupancy.md). For clarity, the local fact used here is the following: on a fixed chart centered at an integral critical point \(\alpha_p\) of order \(m_p=2\) or \(3\) with depth \(d_p=v_p(x-\alpha_p)\), reading the score modulo \(p^e\) leaves raw classes of precision
\[
 d_p+e-\min(e,m_p d_p)
\]
up to a fixed bad-prime loss. The score itself is already frozen to \(f(\alpha_p)\) modulo \(p^{\min(e,m_p d_p)}\). On the regular chart use \(d_p=0\); the same statement is the simple lifting count with a fixed bad-prime loss. In a critical chart it follows by substituting \(x=\alpha_p+p^{d_p}u\) and applying the unit-parameter divided difference after extracting the first \(p^{m_p d_p}\). At a fixed bad prime the coefficient of the first derivative term in the local parameter has bounded additional valuation, absorbed in the stated constant. At most two actual \(f'(x)=0\) roots are handled separately.

Take charts over all primes dividing \(2B_\ell\). Since \(\prod_p p^{d_p}\mid f'(x)\ne0\) and \(|f'(x)|\ll_f M^2\), there are \(M^{o(1)}\) possible depth products supported on these primes, and \(2^{\omega(2B_\ell)}=M^{o(1)}\) choices of critical point labels. One can bound the smooth support count by Rankin at any fixed positive exponent. The finite bad-prime refinements are fixed. Write
\[
 S=\sum_p d_p\log p,\quad
 F(k)=\sum_p \min(m_p d_p,v_p(B_k))\log p,\quad
 R(k)=S+\log B_k-F(k).
\]
At each stage the read modulo \(B_k\) has a known frozen congruence modulo \(D_{\mathrm{fr},k}=\prod_p p^{\min(m_p d_p,v_p(B_k))}\). Each such score residue has at most \(M^{o(1)}\) compatible raw classes, of pitch \(\gg_f \exp R(k)\), by multiplying the local statements. Choose the first \(k\) with pitch \(>H\) after accounting for the fixed constant: then
\(R(k)\le \log(C_f H)+\log b_*\), unless \(k=0\), which already costs at most a bounded number on the chart. After the given chain, if necessary, append \(2\)'s as dummy factors. They introduce no genuine score digit and the score is already determined by the fully chosen genuine coordinates. These stages make the pitch eventually pass \(H\); they use only the primes in the same charts. This explains the no-unread-coordinate stipulation if such stages are required.

Fix this \(k\). The modulus \(D_{\mathrm{fr},k}\) decomposes into divisors \(q_i\mid b_i\) of the stages up to \(k\): for a common-prime triangular chain \(v_p(q_i)=\min\{v_p(b_i),[v_p(D_{\mathrm{fr},k})-v_p(B_{i-1})]_+\}\), and for coprime factors \(q_i=(D_{\mathrm{fr},k},b_i)\). Their product is \(D_{\mathrm{fr},k}\). With previous choices known, the frozen condition makes the new digit belong to one residue modulo \(q_i/\gcd(q_i,u_i)\) on the triangular branch: first subtract the earlier terms and divide by \(B_{i-1}\) at the relevant primes. In a coprime stage use \(w_{j(i)}\) in place of \(u_i\); all unread positions other than \(j(i)\) are zero modulo \(b_i\). This step is exact even when the host is not proper. Previous actual digits are fixed, not just their numerical partial sum. Stages with no new coordinate make no new choices.

Use the elementary interval inequality \(\lceil L/q\rceil\le L q^{-(2/3)\log_b L}\) for \(q\mid b\), \(1\le L\le b\), proved in [the interval digit estimate (6)](https://github.com/Su-long-ai/math/blob/0b0b0253/notes/support-score-prime-power-digital-occupancy.md#3-arbitrary-composite-bases-for-uniformly-distributed-individual-digits). Since \(b/q^{2/3}\ge1\), the new digit contributes at most \((b_i/q_i^{2/3})^\sigma\gcd(u_i,b_i)^{2\sigma/3}\) when \(L_i\le b_i^\sigma\), and similarly in the coprime case. The same bound holds with no new digit or a dummy digit because the factor is at least one. Multiplying after the seed digits costs at most
\[
 V_0G^{2\sigma/3}\exp\big(\sigma(\log B_k-\tfrac23 F(k))\big)
 \le V_0G^{2\sigma/3}\exp\big(\sigma R(k)\big),
\]
since \(F(k)\le3S\). Once a prefix is chosen its actual score residue modulo \(B_k\) is determined, including carries and a fixed translate. Each compatible raw class contributes at most one integer in \(H\). Summing the subpower number of charts gives (A).

## 2. A stronger squarefree support-graph clause

Let \(Q\) be any supplied squarefree product of good primes of polynomial height with \(Q>H\). Regardless of how the generators are arranged, reading \(f(x)\bmod Q\) admits at most \(3^{\omega(Q)}\) raw classes modulo \(Q\), using the cubic root bound separately in each field. Thus
\[
 \#\{x:f(x)\in P\}\ll M^{o(1)}
       \prod_{j:\ \exists p\mid Q,\ p\nmid w_j}L_j.              \tag{B}
\]
No unit-derivative gate or one-at-a-time enumeration is needed. In particular, if \(s\ge r\) available distinct primes are of comparable size and each affects at most two digits, the support edges can be ordered so that the first \(k\) affect at most \(k+1\) digits for every \(k\). Treat singletons as loops and empty supports as surplus edges. In each graph component first grow a spanning tree, then add its other edges. Cyclic components first have no final deficit between number of edges and vertices; after completing them their accumulated surplus can fund the at most one vertex deficit of every tree component, since overall there are at least as many edges as used vertices. In a partial tree exploration the local excess is never more than one. This proves the ordering claim also for disconnected graphs and repeated supports. Taking the first prefix with product \(>H\) in (B) gives the same high-rank saving at equal widths when this prefix is short enough. Unlike (A), (B) does not require a unit on a newly introduced coordinate, but it reads each prime only once.


## Full coefficient support is also possible when the true local palettes are short

A separate use of the same charts needs **no sparse matrix**. Suppose \(b_1,\ldots,b_\ell\) are pairwise coprime, and at each actual \(b_i\) the entire score host projects inside \(c_i+\lambda_i[0,K_i)\pmod{b_i}\), where \((\lambda_i,b_i)=1\) and \(K_i\le b_i^\sigma\). Write \(D_*=B_\ell\), and suppose either the chart cutoff is achieved before exceeding \(D_*\), or that each class modulo \(D_*\) holds at most \(J\) distinct actual host integers. Then
\[
  \#\{x\text{ in the raw interval}:f(x)\in P\}
       \ll M^{o(1)}\max(1,J)(b_*H)^\sigma.                     \tag{C}
\]
In the first case omit \(J\). The prescribed local arc is used only as an upper cover; local palettes need not be independent. Indeed each read in a frozen class allows at most \(\lceil K_i/q_i\rceil\) elements because \(\lambda_i\) is a unit and \(q_i\mid b_i\). Multiply those caps over the coprime factors and use exactly the depth compensation of (A). With extra dummy stages, each original full score class leaves at most \(J\) actual integer scores and hence at most \(J\) further residues. This replaces the last fixed-coordinate argument of (A). One can always use \(J\le 1+\lfloor\Delta/D_*\rfloor\) by actual score span.

For an explicit equal-width high-rank example with **every generator a unit at every modulus**, take \(r\ge3\), \(I_j=[0,L)\), and \(r\) pairwise coprime moduli \(b_i\asymp (2rL)^3\). The fixed CRT coefficient matrix has diagonal \(-1\) and off-diagonal \(+1\), invertible over \(\mathbb Q\) (its eigenvalues are \(r-2,-2,\ldots,-2\)). Construct each \(w_j\in[D_*,2D_*)\) from this column. Modulo each \(b_i\) the actual coefficient sum is one signed interval of length at most \(r(L-1)+1\), which is \(\le b_i^{1/3}\). A chosen actual vector is determined by its set of exact signed row sums: those sums fit in an interval of length \(<b_i\), hence are read from residues, and the matrix is invertible. Thus the presentation is proper even modulo \(D_*\), and \(J=1\). When \(r\to\infty\) and \(\log r=o(\log L)\), the actual volume \(V=L^r\), \(D_*=V^{3+o(1)}\), \(b_*=V^{o(1)}\), and \(\Delta\ll D_*rL\). It follows from (C) that the arbitrary-translate occupancy is \(M^{o(1)}V^{1/3+o(1)}\) (uniform at critical polynomial height). No modulus sees a sparse support here, no generator divisibility supplies the structure, and all generators can be comparable in real size. What is supplied is a genuine short **projected sum** in each local ring.


**Robust local supply on the same actual roots.** Let a bank have \(N\) pairwise coprime moduli \(b\in[B,2B]\), with \(B\to\infty\), and prescribe one real local palette (as in (C)) at each modulus. One need not assume the same actual roots hit every palette. If a fraction at least \(\theta\) of all original root–modulus incidences hits its palette (nonnegative root weights \(\le1\) are allowed), at least a \(\theta/2\) fraction of the total root weight is on roots hitting at least \(\theta N/2\) of the moduli. Choose \(k\) distinct bank indices uniformly, with \(N\ge4k/\theta\) and \(B^k>(C_f H)^3\). The probability those indices are all hits for any such root is at least \((\theta/4)^k\). Thus there is **one actual subbank** retaining at least \((\theta/4)^{k+1}\) of the original weight. Its product is large enough for the raw pitch cutoff on every chart: \(R(k)\ge(\log B_k)/3\), since \(F(k)\le3S\) and \(F(k)\le\log B_k\). Apply (C) to the retained physical population. In particular, a fixed \(\theta>0\) and \(k\asymp 1+\log H/\log B\) incur only subpower loss. Assuming a power window \(\theta\ge B^{-\epsilon}\) gives the explicit factor \((4/\theta)^{k+1}\), not a claim of losslessness. This remains a conditional local-palette receiver: it does not assert that the needed local densities hold on arbitrary score containers. For distinct good primes and arbitrary palettes of cardinality \(\le b^\sigma\), use (B) instead, and it suffices that \(B^k>H\).

## 3. An independent generic-stride bound uniform over all late translates

There is also a rigorous “most boxes” result without any divisibility or support premise. Fix any nonempty digit grids \(I_j\) of cardinality \(\le L_*\), with \(V=\prod|I_j|\). Independently choose every generator \(w_j\) uniformly among \(D\) consecutive integers, with arbitrary deterministic center in each coordinate. If \(D\ge (V(2M+1))^{1+\eta}\), then for any fixed integer \(k>1/\eta\), with probability at least \(1-(V(2M+1))^{1-\eta k}\) **every** integer translate contains at most \(L_*^{k-1}\) actual distinct cubic scores, or \(3L_*^{k-1}\) genuine roots. This covers Boolean and equally wide growing-rank boxes of width \(M^{o(1)}\). It applies to polynomial-height genuine perturbations at the target: \(V\asymp n^2\), \(M\asymp n^2\), independent perturbation size \(D=n^{4+\epsilon}\) suffices after fixing \(\eta<\epsilon/4\). It is a generic bound, not an upper for chosen adversarial strides.

For the proof, if an offset has \(k+1\) hit witnesses with affinely independent coefficient vectors \(a_0,\ldots,a_k\), they give \(k\) independent equations
\( w\cdot(a_i-a_0)=f(x_i)-f(x_0)\).
Condition on all except an invertible \(k\times k\) minor of the stride coordinates. There is at most one remaining solution, of probability \(D^{-k}\). There are at most \((V(2M+1))^{k+1}\) possible true vector and raw-root packets. Subtracting one witness has eliminated the arbitrary late offset, so there is no union cost over offsets. On the complement of the bad event any actual score set admits representatives in coefficient space spanning an affine subspace of dimension at most \(k-1\); projection to independent coordinates bounds its cardinality by \(L_*^{k-1}\). No properness premise is needed.

## Literature boundary

The original [Croot–Mao–Yip, arXiv:2603.14654v1, Theorems 2.4–2.5 and §6.4](https://arxiv.org/html/2603.14654v1) studies whole Hilbert-cube containment and complete sumsets in powers; its conditional near-optimal sparse-AP count is for powers of order at least four, not cubes. [Dietmann–Elsholtz–Ruzsa, arXiv:2603.17132v1, Theorems 1.4 and 1.6](https://arxiv.org/html/2603.17132v1) likewise concerns the maximal dimension of an entirely contained Hilbert cube (with extra anchored hypotheses for its pure-power result). Neither gives a bound on an intersection at density \(V^{-1/2}\). [Maynard, Theorem 1.2](https://arxiv.org/pdf/1510.07711#page=2) is a polynomial asymptotic for a fixed sufficiently large positional base and one omitted digit; it is not a uniform theorem for small equal widths or unrelated coefficient directions. [Glasscock–Moreira–Richter, §5.6](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.12902) discuss polynomial transversality beyond their proved affine theory as a question. None of these sources has been used as an arbitrary-generator occupancy theorem. The generic perturbation result is also different from a random coding theorem on the **raw** roots: here the random quantities are score generators, all actual cubic roots are counted, and all late score translations are simultaneous.
