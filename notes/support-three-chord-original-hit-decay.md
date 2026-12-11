# Original three-chord hits at a literal composite modulus

**The unrestricted eighth moment remains open.** This is an independent continuation of [literal residue color alignment](https://github.com/Su-long-ai/math/blob/df474edf2ebdb66e5c25fdf35599f88129746317/notes/support-original-residue-color-alignment-square-sieve.md). The two-prime colors and signed kernels are not recomputed. The fourth hit can be sharpened by a genuinely uniform, but **subpower**, amount relative to the usual binary-divisor majorant. This does not lower the fixed-power \(\delta>1/3\) classification threshold for unrestricted inputs.

Fix an integral cubic \(f\), arbitrary actual \(A\subset[-M,M]\) of size \(n\), and \(M\le n^C\). Let \(Q=pq\), or more generally any integer \(1\le Q\le n^{1-\epsilon}\). For \(s\ne0\) let \(r(s)\) count the ordered real pairs with \(x\equiv y\bmod Q\) and \((f(x)-f(y))/Q=s\). Put
\[
   R=\sum_s r(s),\quad B=\max_s r(s),\quad S=\{s:r(s)>0\},\quad
   K_Q=\sum_{a\bmod Q}|A_a|^2.
\]
Then \(R=K_Q-O_f(n)\), \(K_Q\ge n^2/Q\), and thus \(R\asymp K_Q\), with no balanced-residue assumption. The usual cubic division lemma uniformly gives
\(B\le \exp(C_1\log n/\log\log n)\) in polynomial height, using the standard maximal-order upper bound for the divisor function. The **actual weighted** number of 4-nonzero matched octets is \(E(r)=\sum_{u+v=w+z}r(u)r(v)r(w)r(z)\). The use of original pairing and its scores, not a replacement alphabet, is essential.

## A uniform small loss on the three-chord hit number

There is \(c=c(f,C,\epsilon)>0\) such that, with \(\rho=\exp[-c(\log\log n)^{1/4}]\), for every such \(A,Q\),
\[
                    E(r)\ll \rho\,B R^3 .
\]
A sharper statement for the **support-only fourth hit** is
\[
 \sum_{s_1+s_2+s_3+s_4=0} r(s_1)r(s_2)r(s_3){\bf1}_{S}(s_4)
       \ll \rho\, (B/\overline B)^{3/4}R^3,\qquad
       \overline B=R/|S|.
\]
Thus uniform or comparable multiplicities give a true subpower fraction of fourth hits for arbitrary gaps; no raw small-doubling assumption is made. General multiplicities can still erase the saving versus the trivial support-only hit count \(R^3\). On the full equality stock, \(\ll n^4+\rho B R^3\) is valid by separating exact zero using the original Fourier fourth norm. Additional colored slot masks can only reduce the positive count.

**Unweighted large-layer estimate.** Uniformly for \(U\subset S\) with \(|U|\ge(R/B)\rho^2\), one has \(E(U)\le \rho |U|^3\) after choosing \(c\) small enough. Otherwise polynomial [Balog–Szemerédi–Gowers](https://arxiv.org/abs/2308.10245) gives a genuine subset \(U'\subset U\) with \(|U'|\ge \rho^{O(1)}|U|\) and \(|U'-U'|\le \rho^{-O(1)}|U'|\). Apply [Sanders, Theorem 11.3, torsion-free case](https://msp.org/apde/2012/5-3/apde-v5-n3-p05-p.pdf#page=24), with \(A=U',S'=-U'\). The difference box contains a proper progression \(P\), of rank \(d=O((1+\log(1/\rho))^4)\) and size at least \(\exp[-O((1+\log(1/\rho))^4\log(2+\log(1/\rho)))]|U'|\). By Plünnecke, \(|U'+P|\le \rho^{-O(1)}|U'|\). Pigeonhole on genuine representations of an element of \(U'+P\) to find a translate of \(P\) (or its reflection) capturing at least \(\exp[-O(\log\log n\,\log\log\log n)]|U|\) labels of \(U\). Its proper coefficient volume is \(V\le \rho^{-O(1)}|U|\).

For each captured label choose **one actual** matched chord realizing it. Call their number \(m\). Apply the [weighted auxiliary quotient receiver](https://github.com/Su-long-ai/math/blob/7d8a5263fee4dea45ac285a6ecc7f8f84c30114a/notes/support-raw-paired-self-gap-diversity.md#a-conditioned-fixed-rank-quotient-receiver-without-balanced-raw-classes) using primary modulus \(Q\). Its proof does not require a prime primary modulus: exclude auxiliary primes dividing \(Q\); then the physical divisor argument applies to the actual multiplier \(Q\ell\). It also works uniformly at this growing rank: the coordinate volume factor is \(6^d\), the cubic subbin constant is at most three, and the uniform divisor loss is \(\exp(C_2\log n/\log\log n)\) independent of \(d\). In detail, \(m^2J\ll 6^d V K_Q\,\exp(C_2\log n/\log\log n)\log J\), taking the auxiliary prime scale \(J=\lfloor(m^2/(C_3nK_Q))^{1/d}/4\rfloor\) with a sufficiently large absolute \(C_3\). The rank-zero case cannot hold many distinct labels. Since \(m^2/(C_3nK_Q)\ge n^{\epsilon-o(1)}\), this \(J\) exists. Choosing \(c\) small makes \(\log J\) an arbitrarily large fixed multiple of \(\log n/\log\log n\), whereas
\(V K_Q/m^2\le\exp(C_1\log n/\log\log n+o(\log n/\log\log n))\).
This contradicts the displayed upper. The actual primary residue graph and the same normalized labels are retained throughout; no rank-one reduction is assumed.

**Lift to original occurrence weights without dyadic logarithm.** With \(U_t=\{s:r(s)>t\}\), use \(r=\int_0^B{\bf1}_{U_t}\,dt\) in the original \(L^4\) Fourier norm. On large layers the preceding estimate gives \(\rho^{1/4}|U_t|^{3/4}\), whose integral is at most \(\rho^{1/4} B^{1/4}R^{3/4}\) by Hölder. All other layers together contribute at most \(B((R/B)\rho^2)^{3/4}\) by the trivial unweighted energy. Raising to fourth power gives the claim. Another Hölder application to \(\widehat r^3\widehat{{\bf1}_S}\) proves the stated hit count with the actual multiplicities and an unweighted fourth target. Neither step sets the real multiplicity equal to one.

**What this can pay.** At the critical unweighted power \(T=n^{16/3}\), if the actual \(B\) and \(R/(n^2/Q)\) are both \(\exp(o((\log\log n)^{1/4}))\), take \(Q\asymp n^{2/3}\exp[-a(\log\log n)^{1/4}]\), \(0<a<c\). Both \(Q^2n^4\) and \(Q^2 \rho B R^3\) are \(o(T)\). This is a conditional improvement at the exponent endpoint, with room for a subpower deficit if the same extra quantitative conditions hold. Divisor and prime-bank losses for arbitrary \(A\) are **not** known to be this small. Further, even with ideal multiplicities this proof has no fixed positive power of \(n\) in the hit fraction, hence does not handle any new fixed \(\delta<1/3\).

## Why a local square test with a new fourth gap at every prime cannot close this

For the depressed cubic \(f(x)=x^3+\kappa x\), put \(x-y=Qd\), \(u=x+y\). A given nonzero normalized target \(s\) hits precisely when one of the actual signed divisors \(d\mid s\) gives
\[
  (4s/d-Q^2d^2-4\kappa)/3=u^2,
   \qquad x=(u+Qd)/2,\quad y=(u-Qd)/2
\]
with parity and actual \(x,y\in A\). Both signs of \(u\) must be handled, with a single sign when \(u=0\). The fourth raw gap is the **same** exact integer divisor for every local test.

In contrast, at every good auxiliary prime \(\ell\nmid3Q\) with \(Qs\not\equiv0\) and \(27(Qs)^2+16\kappa^3\not\equiv0\bmod\ell\), the projective cubic
\(x^3-y^3+\kappa(x-y)z^2=Qs\,z^3\)
is smooth (check the partial derivatives at infinity and the affine critical values). Hasse supplies at least \(\ell+1-2\sqrt\ell-3\) affine pairs. Every such pair has \(x\not\equiv y\) and hence gives a local nonzero \(d=(x-y)/Q\) satisfying the square test. For the pure cube at \(\ell\equiv2\bmod3\) the \(y\)-choice even gives exactly \(\ell\) affine pairs by the cube permutation. So no power-density gain follows from requiring existence of *some* local square-gap witness separately at each prime. Those witnesses can be entirely unrelated to the global signed divisor and to membership in the actual root alphabet. This is a route obstruction, not an impossibility of more genuinely coupled arithmetic sieving.
