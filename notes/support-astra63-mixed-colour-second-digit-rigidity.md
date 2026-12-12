# Rigid true second digits down to the square-root prime scale by one shared mixed colour

**Conditional theorem in the critical low-fold model.** This improves the real-lift threshold in [the original second-digit theorem](https://github.com/Su-long-ai/math/blob/261df117119d64413e511bfdcdd8dbe79a3d6d25/checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md) from \(\beta>4/5\) to **every \(\beta>1/2\)**. It uses a single actual secondary prime \(q\) shared across every original \(p\)-row. Its price is a decomposition into genuine \(x\bmod q\) classes; each typical class has at most the scale \(n/(pq)\), which is still a positive power. The same improvement gives the all-prime four-cube exclusion at \(\beta>4/5\) via smaller real carries. It does not supply a cube in an arbitrary sparse row, and it assumes the genuine near-sixth integer host, not an arbitrary eighth-moment excess.

## 1. Statement and the independently chosen auxiliary modulus

Let \(X\subset[-M,M]\cap\mathbf Z,\ |X|=n,\ M=n^{2+o(1)}\), \(S=f(X)\), where \(f(x)=A x^3+B x^2+C x+E,\ A\ne0\) is fixed integral. Assume \(|kS|\le n^{2+o(1)}\) for each fixed \(k\). Fix an integer \(\ell\ge6\). For any fixed \(1/2<\beta<1\), choose a fixed \(0<\gamma<1\) close enough to one that
\[
 s_1=\beta-(4-3\gamma)(1-\beta)>0,\qquad
 s_2=\gamma(1-\beta)-\max(2-3\beta,0)>0.                     \tag{1}
\]
This is possible since their limiting positive margins are \(2\beta-1\) and \(\min(1-\beta,2\beta-1)\). Fix \(0<\eta<s_1\).

For almost all primes \(p\asymp n^\beta\), put \(m=n/p,\ H=1+M/p^2\), so \(H=m^{2+o(1)}\). There exists one prime \(q\asymp m^\gamma\), \(q\ne p\), for which, with
\[
 R=\left\lfloor \frac{p q^3}{m^4}n^{-\eta}\right\rfloor ,
                                                               \tag{2}
\]
the following holds. Outside a set of residue cells \((r,a)\bmod(p,q)\) containing in total \(O(n^{1-\eta/2+o(1)})\) true roots, each pair of equal-length lists, length at most \(\ell\), drawn from this same genuine cell satisfies
\[
 x=r+pt,\qquad
 \Delta t\equiv0\bmod p,\quad |\Delta t^2|_p\le R
 \quad\Longrightarrow\quad
 \Delta t=0,\quad \Delta t^2\equiv0\bmod p,\quad
 \Delta f(x)=0.                                                   \tag{3}
\]
The first and last conclusions are integer equalities; the middle one is not. In particular \(u=t\bmod p\) is injective on each good cell. The small window in (3) can be replaced by any menu of at most \(2R+1\) residues of \(D\), including zero, selected for each \(a\) using all inputs except \(r\). This alters the exceptional cells, not the prime selection.

Here are the powers used at the same primes, without any independence assertion for two unrelated marginal projections. Set \(Y=2S\) and \(Z_0=\ell S-\ell S\). The [cubic fourth moment](https://github.com/Su-long-ai/math/blob/261df117119d64413e511bfdcdd8dbe79a3d6d25/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) gives \(|Y|=n^{2+o(1)}\) by Cauchy. All fixed sums and differences of the relevant score sets have size at most \(n^{2+o(1)}\), by the low-fold assumption and the Ruzsa triangle inequality. The [typical prime-power projection](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) applies to this single true low-doubling \(Y\), simultaneously at \(p^2,p^3\). Thus \(|Y\bmod p^2|=p^2n^{o(1)}\), and
\[
 |Z_0\cap p^3\mathbf Z|
    \le n^{o(1)}\max(1,n^2/p^3).                                  \tag{4}
\]
For (4), translate distinct representatives from \(Y\bmod p^3\) by the displayed kernel; these are disjoint actual readings in \(Y+Z_0\).

Select a largest true fibre \(Y_0\) of \(Y\) modulo \(p^2\), with residue \(a_0\); put \(Z=(Y_0-a_0)/p^2\). Then \(|Z|=m^{2+o(1)}\); also \(|Z+Z|\le m^{2+o(1)}\) by translating the unnormalised sum fibre by representatives of \(Y\bmod p^2\) inside \(3Y\). Thus the actual normalized integer set \(Z\) has subpower doubling and polynomial height. The same projection theorem applied *after this \(p\) and this real fibre are fixed* gives \(|Z\bmod q^2|=q^2 n^{o(1)}\) for almost all primes in the \(q\) window. Choose the prime to avoid all prime divisors of nonzero members of \(Z_0\cap p^3\mathbf Z\), feasible by (4), polynomial height and the margin \(s_2\). We also require the raw collision bound
\[
 \sum_{r\bmod p,\ a\bmod q}|X_{r,a}|^2\le \frac{n^{2+o(1)}}{p q}.     \tag{5}
\]
First the original dyadic prime divisor average gives \(\sum_r |X_r|^2\le n^{2+o(1)}/p\) for almost all \(p\). After such a \(p\) is fixed, each nonzero true difference of two roots in the same \(p\)-row is divisible by only \(O_{\beta,\gamma}(1)\) primes \(q\asymp m^\gamma\). Include \(n\) diagonal pairs and use the divisor average and Markov in the \(q\) window; \(pq<n\) by a power. This gives (5) for almost all such \(q\). Intersect these good conditions.

## 2. Retain the quadratic auxiliary congruence, not two separate divisibilities

Use the same genuine integer pool \(K=\{z/p^2:z\in Z_0,\ p^2\mid z\}\) for all colours and rows. Every residue \(c\bmod q^2\) satisfies
\[
 |\{k\in K:k\equiv c\bmod q^2\}|
                        \le (m/q)^2 n^{o(1)}.                    \tag{6}
\]
Indeed combine one representative of each \(Y\bmod p^2\) residue with one true element of the selected \(Y_0\) for each distinct normalized \(Z\bmod q^2\) residue. They give \(p^2q^2n^{-o(1)}\) distinct genuine residues modulo \(p^2q^2\) in \(2Y\). Adding \(p^2 k\) with common residue \(k\bmod q^2\) cannot collide between any two of these representatives. All resulting integers belong to \(2Y+Z_0\). This proves (6) even for nonzero \(c\).

For a pair of lists in one cell as in (3), use \(\Delta t=pJ\), \(|J|\ll_\ell H\); since the actual \(x\)'s all have residue \(a\bmod q\), \(q\mid J\). Here \(\Delta x=p^2 J\). Write \(D=\Delta t^2\bmod p\) and \(k=\Delta f(x)/p^2\in K\). The two exact integer Taylor expansions, first about \(r\) and then about the canonical \(a\), give
\[
   f'(r)J+(3Ar+B)D\equiv k\bmod p,\qquad
                  k\equiv f'(a)J\bmod q^2.                         \tag{7}
\]
The second equality uses no condition on the second moment: all higher terms in the true expansion at \(a\) are \(q^2\)-multiples, and \(p^2\) is a unit modulo \(q^2\).

Fix \(a\) and one proposed \(D\), and enumerate the \(O_\ell(1+H/q)\) choices of \(J\in q\mathbf Z\); for each, (6) limits \(k\) to \((m/q)^2n^{o(1)}\) choices by the second congruence. Since \(H/q<p\) by a power from (1) (use \(4-3\gamma\ge2-\gamma\)), a nonzero \(J\) in this range cannot be zero modulo \(p\): write \(J=qJ'\). Thus for each \((J,D)\ne(0,0)\), the first congruence in (7) is a nonconstant polynomial of degree at most two in \(r\). Exclude its at most two roots, and the one possible root of \(3Ar+B=0\bmod p\). The total number of excluded \((r,a)\) is
\[
 \ll q\big(1+R\,(H/q)(m/q)^2n^{o(1)}\big)\le pq\,n^{-\eta+o(1)}.
\]
Use (5) and Cauchy to remove only \(O(n^{1-\eta/2+o(1)})\) actual roots. On a remaining cell, (7) implies \(J=D=0\). Then \(\Delta f(x)\in Z_0\cap p^3\mathbf Z\) and \(q\mid\Delta f(x)\), so it is zero by construction of \(q\). This proves (3), including the same-cell one-element alias exclusion. Across all surviving cells the mean raw occupancy is \(n^{1-o(1)}/(pq)\); deleting cells smaller than \(n^{-\sigma}n/(pq)\) costs at most \(n^{1-\sigma}\) roots, for every fixed \(\sigma>0\). We do not assert typical occupancy a priori for an arbitrary specific cell.

## 3. Local consequences with the smaller real carry and kernel

* The original five-dimensional cube obstruction uses only the exact degree-two lifts (3), so it holds in every remaining cell for all \(1/2<\beta<1\). The same is true for the [higher polynomial Boolean exclusions](https://github.com/Su-long-ai/math/blob/261df117119d64413e511bfdcdd8dbe79a3d6d25/checkpoints/original-rigid-higher-polynomial-cube-exclusion.md), for \(\ell\) large enough depending on the fixed shape.
* For the stronger **four-cube exclusion at every good prime**, write \(y=(x-a)/q=y_0+p w\) with \(y_0\) the canonical residue modulo \(p\). Then \(u=t\bmod p\) is an affine bijection of \(w\bmod p\). The actual \(w\) and the true \(f(a+qy)\) have centered Boolean degree at most two on a putative four-cube, by (3). The [centered exact obstruction](https://github.com/Su-long-ai/math/blob/261df117119d64413e511bfdcdd8dbe79a3d6d25/checkpoints/original-centered-boolean-lifts-no-four-cube.md) applies directly to the depressed \(y+(3Aa+B)/(3Aq)\). Its denominators are \(p\)-units, and its center is a unit because \(3Ar+B\ne0\bmod p\). The ordinary rational quadratic carry coefficients there are now \(O(H')\), \(H'=1+M/(p^2q)\); the exact coefficient identities are unchanged because \(f(a+qy)\) is affine in the depressed variable plus \(Aq^3\) times its cube. The two positive bounds in that argument require \((H')^8=o(p^2)\) and \((H')^5=o(p^2)\), so it suffices that \(4(2-\gamma)(1-\beta)<\beta\). Taking \(\gamma\) close to one makes this possible at **every \(\beta>4/5\)**. The root-range scaling is real and all fixed-denominator rational height bounds still hold.
* For any actual integer progression \(w=w_0+d i,\ 1\le i\le L,\ d\ne0\), of polynomial height in a single good cell, if it contains \(v\) true indices then
\[
 v^6 \ll n^{o(1)}L(m/q)^2(1+L^2/p).
\]
Use the weighted cubic Vinogradov bound [Bourgain–Demeter–Guth, Theorem 4.1](https://arxiv.org/pdf/1512.01565): the three six-fold index-moment readings have support \(\gg n^{-o(1)}v^6\). For a fixed first index sum, all true score differences are divisible by \(p^2q^2\), by exact expansion in the index and disappearance of the linear term. Thus (6) allows at most \((m/q)^2n^{o(1)}\) scores on that first reading. With first sum and score both fixed, after division by \((pqd)^2\), the equation is
\((3Ax_0+B)\Delta i^2+A p q d\,\Delta i^3=0\), with \(x_0\equiv r\bmod p\). The first coefficient is a unit, so \(O(1+L^2/p)\) second readings remain and the third is determined exactly. This proves the stated bound.

The improvement uses the common **true** \(q^2\) kernel slice, plus the correlated auxiliary congruence in (7); merely learning \(q\mid J,\ q\mid k\) would stall at \(\beta>2/3\). None of these results asserts that an exact required modular configuration is supplied by arbitrary original sparse octets, nor that the eighth-moment target has been solved.

## 4. Three-cube obstruction at every \(\beta>3/4\)

The triangle-plane elimination below is due to the parent line; the new point is the application of (6) and the second congruence of (7) to each edge pair, reducing its early dictionary. Choose \(\gamma\) close enough to one that \(3(4-3\gamma)(1-\beta)<\beta\), and if necessary decrease \(\eta\) to be smaller than \(\beta-3(4-3\gamma)(1-\beta)\).

Suppose one good cell contains a three-dimensional affine Boolean cube of \(u=t\bmod p\), all steps \(h_i\ne0\), with repeated vertices allowed. Write \(L=f'(r)\), \(B_r=3Ar+B\). Above three base two-faces, define true integers
\[
 c_{ij}=\Delta_i\Delta_j t/p,\qquad
 k_{ij}=\Delta_i\Delta_j f(x)/p^2 .
\]
They are integral by the first and second digit expansions. Since all vertices have one raw \(q\)-colour, \(q\mid c_{ij}\), \(|c_{ij}|\ll H\), and \(k_{ij}\equiv f'(a)c_{ij}\bmod q^2\), by exactly the two-vertex-on-each-shore instance of (7), which did not require the short \(D\) menu. Thus the common edge dictionary in this colour, chosen independently of \(r\), contains at most
\(\mathcal D=(m^4/q^3)n^{o(1)}\) pairs \((c,k)\). The first congruence of (7) gives \(k_{ij}-L c_{ij}=2B_r h_i h_j\ne0\bmod p\).

On the cube the exact third differences of \(t,f(x)\) vanish by (3), so both have Boolean degree at most two. Read the third Boolean coefficient of \(f(r+pt)\) after dividing by \(2p^3\) and reduce modulo \(p\). Using the integer linear \(t\)-coefficients modulo \(p\) equal to \(h_i\), and its exact quadratic coefficients \(p c_{ij}\), this gives
\[
 \sum_{i<j}c_{ij}/(h_i h_j)=-3A/B_r,\qquad
              2B_r^2\sum_{i<j}\frac{c_{ij}}{k_{ij}-L c_{ij}}+3A=0.
\]
For each ordered triple of dictionary pairs, recall \(B_r^2=3A L+B^2-3AC\). Discard denominators identically zero, which cannot be used here. If \(s\) of the \(c_{ij}\) are nonzero mod \(p\), the rational expression in \(L\) has value \(3A(1-2s)\ne0\) at infinity for \(p>5,\ p\nmid A\). Therefore clearing its nonzero linear denominators gives a nonzero polynomial of degree at most three; there are at most three \(L\) values and at most six \(r\) values. Summing over the \(q\) colours charges \(q\,O(\mathcal D^3)\) cells, and (5) again removes only \(O(n^{1-\eta/2+o(1)})\) roots in addition to the first exclusions. In each surviving genuine cell the three-cube is absent, and the standard cube induction consequently gives \(|W|\ll |W-W|^{3/4}\) for every subset \(W\) of its \(u\)-image. No assertion of such a cube's existence is made for arbitrary sparse raw rows.

## 5. Shared algebraic slope charts, and an exact common carry mask

Two consequences keep the auxiliary colour but do not require an actual short progression in the lifted integer \(w\).

First, for each colour \(a\), fix any \(J_0\) nonzero rational functions \(d_i(r)\) over \(\mathbb F_p\), with numerator and denominator degrees bounded by a fixed constant. The functions may depend on the whole input, \(p,q,a\), but are chosen as functions of \(r\), not independently at each \(r\). Let \(L_0\) satisfy \(J_0 L_0^2\le c_\ell R\), for sufficiently small fixed \(c_\ell>0\), and \(L_0^2<p/(2\ell)\). After excluding another \(O(n^{1-\eta/2+o(1)})\) true roots, **each** chart
\[
                  u=b+d_i(r)j\bmod p,\quad 1\le j\le L_0,          \tag{8}
\]
with arbitrary private center \(b\), has at most \(n^{o(1)}L_0^{1/3}\) true hits. Exclude the poles and zeros of the \(d_i\). In the first equation of (7) use \(D=d_i(r)^2 D_0\) for every \(|D_0|\le 3L_0^2\). This has the same count of \(J,k,D_0\) as before, with \(O(1)\) roots per nonzero \((J,D_0)\) after clearing the bounded-degree denominator. To see nonconstancy when \(D_0\ne0\), \(B_r d_i(r)^2\) cannot belong to the linear span of \(1,L(r)\), where \(L(r)=f'(r)\). Indeed \(3A L(r)+B^2-3AC=B_r^2\). If a nonzero linear combination of \(1,L\) is nonzero at the unique zero of \(B_r\), division by \(B_r\) yields a simple pole there. If that combination vanishes there, it is a nonzero scalar multiple of \(B_r^2\), yielding a simple zero. Neither is a rational square in any odd characteristic. The \(D_0=0,\ J\ne0\) case was already checked. On any true three-fold index equality in (8) we have \(\Delta t\equiv0\bmod p\) and \(\Delta t^2=d_i(r)^2\Delta j^2\bmod p\) because the center term disappears. Thus \(\Delta j^2\equiv0\bmod p\) and is actually zero by the width restriction. The three-fold index-moment pairs are determined by their first coordinate and have only \(O(L_0)\) possibilities. Weighted quadratic Vinogradov (Bourgain–Demeter–Guth, dimension two, exponent six) and Cauchy give \(\gg n^{-o(1)}v^3\) distinct pairs for \(v\) true hits, proving the claim. In particular with even one shared rational slope, choosing \(\gamma\) close enough to one allows \(L_0\asymp(m/q)^{3-\sigma}\) for fixed \(0<\sigma<1\), at every fixed \(\beta>1/2\). It covers natural rotations such as \(1/f'(r)\) away from its poles, without assuming a private slope or an integer progression of the actual lifts.

Second, put \(K_0=K\cap q^2\mathbf Z\), the common actual score-kernel slice. Choose \(\gamma\) still closer to one if needed so \(\beta>(6-5\gamma)(1-\beta)\). For all true equal-length lists inside a surviving cell, and with \(\Delta t\equiv0\bmod p\), one can force the exact equivalence
\[
              \Delta t=0\ \text{in }\mathbf Z
       \quad\Longleftrightarrow\quad
             B_r\Delta t^2\bmod p\in(K_0\bmod p).                    \tag{9}
\]
For the reverse implication, use a known residue \(d'\in K_0\bmod p\) in the first equation of (7), now \(L(r)J+d'=k\bmod p\). Exclude its roots only for \(J\ne0\). For each \(a,d'\), the \(J,k\) dictionary is bounded as in §2; since \(|K_0|\ll(m/q)^2 n^{o(1)}\), the cost is \(O(q m^6/q^5)n^{o(1)}\) exceptional cells, a fixed-power saving against \(pq\) in the stated range. The forward implication is true without exclusions: \(J=0\) in (7) gives \(k\equiv0\bmod q^2\) and \(k\bmod p=B_r\Delta t^2\). Thus on any fixed first-sum residue the adjusted quadratic readings of actual \(\ell\)-tuples are separated into true **integer carry classes** by the exact common difference predicate (9), with no assumption that \(K_0\) is an interval. Each class has its differences in \(K_0\bmod p\); different classes have no such difference. A comparison of unconditioned projected cardinalities cannot recover this shared mask. No proof that actual arbitrary near-six sets are forced into the short chart (8) is used.

[GitHub Actions finite verification](https://github.com/Su-long-ai/math/actions/runs/49014315053/job/150760710291) on the preceding sections checks 1,200 true mixed Taylor records (1,126 nonzero carries; the extra digit is genuinely informative in 944 cases), 35,370 disjoint representative translations, and 400 true triangle fixtures (six modular zeros, not asserted exact). It does not simulate the asymptotic projection supply or establish the scalar theorem.
