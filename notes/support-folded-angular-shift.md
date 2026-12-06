# A true angular carry and primitive \(p^2\) phase on one fixed calibrated shift

**Unrestricted scalar \(E_8\) remains OPEN.** This is a second-digit positive extension for a **linear** shift, independent of the finite-degree Lattès shift. On the original true exact-score product at a fixed-power excess, one globally fixed (polynomial-size) \(j\) gives a fresh dyad of genuinely adaptive primes at which the literal shifted integer has valuation **exactly one**, with controlled angular component. On the same unbinned positive weights, combining the two opposite carry targets cancels every imprimitive additive character at \(p^2\) exactly. One obtains a true primitive \(p^2\) additive and nonprincipal angular multiplicative mode of the folded Gaussian numerator. This is a calibrated numerator, not an unmodified \(A_c\); it does not price prime names or give a matching signed upper.

## 1. The actual same-root positive \(p^2\) shift

Use the original integers \(x=N_E,\ y=N_F,\ s\ne0\) from the [fixed-CM exact split receiver](https://github.com/Su-long-ai/math/blob/070ec7d2b561bce9a48c559677b7e19469543c47/notes/support-unary-curvature-fixed-cm.md), at actual common \(s\). Use two copies of the same actual row weights \(0\le w_E,w_F\le1\), with total positive measure \(W=\sum_s B_s^2\ge n^{5+\delta}\), \(M\le n^C\). An already fixed symmetric unary outer product with \(W\ge n^{5+\delta-o(1)}\) and one-sided row budget \(n^{4+o(1)}\) also works, as in the [growing shift packet](https://github.com/Su-long-ai/math/blob/7c812aeb71c29422e64e98190b0f7b7a318825db/notes/support-growing-fixed-abscissa-shift-packets.md). These conditions ensure the actual exact \(x=y\) atom and all one-\(N\) fibres cost \(n^{4+o(1)}\) and \(M^{o(1)}\), respectively.

Fix \(0<\beta<\delta\), \(Q=n^\beta\), and use a dyad \(\mathcal P\subset[Q,2Q]\) of primes \(p\equiv3\bmod4\) (a fixed positive-density dyad). At each \(p\) omit \(p\mid s\) symmetrically and merge only by the actual normalized residue \(x/s\bmod p^2\), obtaining weights \(\mu_{s,p}\). This screen costs \(o(W)\) in the principal \(\sum_p(\log p)/p\) weighting, as each true nonzero \(s\) has \(O_{C,\beta}(1)\) eligible bad primes. On \(\mathbb Z/p^2\), use the translation by \(1+p\) and a window \(R=\lceil Q(\log(3n))^2\rceil<p^2/2\). Its ordinary Fejér positive square gives
\[
 \sum_{|j|\le R}(R+1-|j|)\sum_a\mu_{s,p}(a)\mu_{s,p}(a+j(1+p))
       \ge \frac{(R+1)^2}{p^2}\Big(\sum_a\mu_{s,p}(a)\Big)^2 .
\]
Weight this by \(p\log p\). The total lower is \(\gg R^2 W\), since \(\sum_{p\in\mathcal P}(\log p)/p\asymp1\).

All positions \(j\equiv0\bmod p\), including \(j=0\), can be removed **on the original actual ledger**. Put \(d=y-x\). If \(d\ne0\), a hit at such a position requires \(p\mid d\), and there is at most **one** allowed \(j\in[-R,R]\) for a given \(p,s,x,y\), since \(s(1+p)\) is invertible modulo \(p^2\). The lost total for this pair is at most
\[
             O(RQ)\sum_{p\mid d}\log p\ll_{C,\beta}RQ\log n .
\]
This is \(o(R^2)\); no bound on the raw \(p^2\)-atom was used. If \(d=0\) the only actual hit in this window is \(j=0\); its total is \(O(R Q^2)n^{4+o(1)}=o(R^2W)\). Both deletions are after the positive square. By symmetry \(j\) and \(-j\) have equal pair correlation at each prime. Dividing by the sum of the positive triangular weights now fixes one global \(1\le j\le R\) with weighted marked total \(\gg W\), at the literal congruence
\[
    \Delta_j=y-x-js\ \equiv jps\pmod {p^2},\qquad p\nmid j s .
\tag{1}
\]
Hence \(v_p(\Delta_j)=1\), \(\Delta_j\ne0\) globally on each such marked pair and \((\Delta_j/p)\bmod p=js\bmod p\) is a unit. The true bounded-height \(\Delta_j\) attaches only \(O_{C,\beta}(1)\) many such primes to each real octet. Thus after forgetting the prime the actual marked mass is \(\gg W/(Q\log Q)\), still \(n^{5+\delta-\beta-o(1)}\) and hence super-fifth. The fixed \(j\) here can be polynomial size; it is not the subpower short shift of the first-digit result.

## 2. Exact positive full primitive additive–angular calibration

Fold the actual lower numerator by \(V=js-y\), keep \(U=x,\ S=s\), and use the literal calibrated integer
\[
 I_j=2(U+V)(UV-S^2)=2\Delta_j\big[x(y-js)+s^2\big].
\]
On (1) the square bracket is \(x^2+s^2\ne0\bmod p\), since \(p\equiv3\bmod4\) and \(p\nmid s\). Thus on the actual hit,
\[
              v_p(I_j)=1,\qquad I_j/p\equiv 2js(x^2+s^2)\pmod p .
\tag{2}
\]
For the tested full original exact-score stock (not just marked pairs) define
\[
 K_{p,j}(E,F)=
 \begin{cases}
 \chi_p(I_j/p)\overline{\chi_p(2js(x^2+s^2))},& p\mid I_j,\ p\nmid js,\\
 0,&{\rm otherwise},
 \end{cases}
\]
where \(\chi_p\) is quadratic, extended by zero at residue zero. This is exactly the **first-valuation angular character of the literal integer \(I_j\)** with a unary correction, value zero at \(v_p(I_j)\ge2\); it is not freely deleting arbitrary edges. On the opposite carry \(\Delta_j\equiv-jps\bmod p^2\) one has the same first-valuation condition but \(K_{p,j}=\chi_p(-1)=-1\).

Average, with the same weight \(p\log p\), the complete test on the untouched original positive products
\[
 \Phi_{p,\lambda}
   =K_{p,j}\Big[e_{p^2}\big(\lambda(\Delta_j-jps)\big)
               -e_{p^2}\big(\lambda(\Delta_j+jps)\big)\Big].
\tag{3}
\]
The full average over \(\lambda\bmod p^2\) is \(+1\) at **either** exact carry and zero elsewhere, by the two opposite angular signs. Most importantly (3) is identically zero pointwise for **every** \(\lambda\equiv0\bmod p\), since its two arguments differ by \(2jps\). Thus the positivity comes solely from full primitive additive frequencies, not just from excluding \(\lambda=0\bmod p^2\) or subtracting an imprimitive sum with an unrelated upper.

Use a single global ordinary integer \(\lambda\) uniform in a sufficiently large fixed-polynomial interval \([1,L_0]\). Its discrepancy from residue Haar modulo each \(p^2\) is \(O(p^2/L_0)\); after summing \(p\log p\) and the actual weights, the total error is \(O(WQ^4/L_0)\). By (1) and the positive opposite-carry contribution, some actual fixed \(\lambda\) gives real total \(\gg W\). In (3) keep only primes with \(p\nmid\lambda\), since the other summands vanish. At least one of the two displayed signed terms then gives real weighted sum \(\gg W\) for the same global \(j,\lambda\). This gives a genuine simultaneous primitive-additive / nonprincipal angular-multiplicative mode on the original calibrated integer data. The output does not assert prediction of its exact rational power class from the single angular residue.

## 3. Exact angular kernel check and scope

The pure angular operator also has a simple completed bound in these same coordinates. For \(s,j\) units and \(p\equiv3\bmod4\), the two first-digit divisibility limbs of \(I_j\) are disjoint. On the first limb \(y-x-js=0\bmod p\), for each \(x\bmod p\) there is exactly one \(y\bmod p\). On the second limb \(x(y-js)+s^2=0\bmod p\) the same holds and \(x,y-js\) are units. Choosing \(x=u+p\xi,\ y=v+p\upsilon\), the respective digits of the vanishing factors, divided by \(p\), are
\[
       \upsilon-\xi+\text{known constant},\qquad
       u\upsilon+(v-js)\xi+\text{known constant}\pmod p .
\]
Both variable coefficients are nonzero, and the other factor is a unit known at that first-digit pair. Each limb is therefore a direct sum of Paley blocks of norm \(O(\sqrt p)\) on completed \(p^2\) score residues. The additive phase in either term of (3) is row times column after this fold, so the same upper holds for the corresponding mixed completed kernel, with the actual original fold as its input. This verifies that the positivity in (3) does not come from a disguised full constant phase. It does not give the **normalized** mixed upper that would contradict the positive lower: that upper needs the actual \(p^2\) atom on the same moduli and weights, not just the complete norm. Likewise the tested calibrated translation \(js\) cannot be removed from (2) or replaced with a different old native numerator for free.

[Exact regression](../experiments/check_support_folded_angular_shift.py) checks 321 physically populated weighted \(p^2\) windows, the two literal first-digit limbs, and real exact plus/minus carries, including the pointwise imprimitive cancellation. Example for cubes: \(E=(7,2;13,14), F=(5,3;6,10)\), true \(s=882,x=-2802,y=-588\), with \(j=7,p=11\), \(\Delta_j=-3960\), \(I_j=-156222380160\), and \(I_j/p\equiv1\bmod11\). This tests arithmetic and weights only, not an asymptotic excess instance.


## 4. One globally payable prime with growing true odd valuation

The same argument actually has a growing-depth regime with a **subpower bank of prime names**. Fix any \(0<c<\min(\delta,1)\) with slack. Set \(P=\exp(\sqrt{\log n})\), take \(p\equiv3\bmod4\) in \([P,2P]\), and choose a common **odd** \(h=c\sqrt{\log n}+O(1)\). Every \(p^h=n^{c+o(1)}\), while the prime family itself has only \(n^{o(1)}\) members. In the true ring \(\mathbb Z/p^{h+1}\) replace the action by translation \(1+p^h\), the prime weight by \(p^h\log p\), and take
\[
            R=\left\lceil(2P)^h(\log(3n))^2\right\rceil
               <P^{h+1}/2
\]
for large \(n\), since \(c\log2<1\). The principal weighted window is still \(\gg R^2W\): the weight divided by the ring size is exactly \(\log p/p\). Actual \(p\mid s\) again costs \(o(W)\) in this reciprocal weighting, even though each \(s\) may now have \(O(\sqrt{\log n})\) primes in the bank.

An unequal actual \(d=y-x\) and a lost \(j\equiv0\bmod p\) can still coexist only at a divisor \(p\mid d\), and for each such \(p\) there is at most one \(j\in[-R,R]\) in the full modulus \(p^{h+1}\). Thus the total lost is \(O(R(2P)^h W\log n)=o(R^2W)\). The exact \(d=0\) part contributes \(O(R(2P)^h P)n^{4+o(1)}=o(R^2W)\) by \(R\gg(2P)^h\) and the original row budget. The same positive averaging fixes one global \(1\le j\le R\) of polynomial height and gives true weighted marked total \(\gg W\) at the exact carry
\[
        \Delta_j=y-x-js\equiv j p^h s\pmod{p^{h+1}},
          \qquad p\nmid js,\qquad v_p(\Delta_j)=h .
\]
At this actual mark the same integer \(I_j\) has \(v_p(I_j)=h\) and
\[
                         I_j/p^h\equiv 2js(x^2+s^2)\pmod p .
\]
In particular the marked prime appears with **odd exact positive valuation** in the literal calibrated integer. Because \(p^h\ge n^{c-o(1)}\) and \(\Delta_j\ne0\) has polynomial height, the number of such \(p\)'s per actual pair is \(O_{C,c}(1)\). The unmarked physical mass is at least \(Wn^{-c-o(1)}\), still super-fifth. One can even fix one common prime \(p\) at only \(n^{o(1)}\) further loss: its name menu is the explicit small bank, though \(p^h\) is a power-sized modulus. This is a **sublinear** modulus since \(c<\delta\le1+o(1)\) in the nontrivial regime \(W\le M^{o(1)}n^6\); it does not by itself give overheight CRT or enumerate the remaining prime factors of \(I_j\).

Replace the value inside the angular character by \(I_j/p^h\) on the literal support \(p^h\mid I_j\), with the same zero extension at higher valuation. The two projectors \(\Delta_j\pm jp^h s\) modulo \(p^{h+1}\) once again have opposite angular signs and cancel at **every** imprimitive frequency \(p\mid\lambda\), pointwise. The finite global \(\lambda\) interval can still have fixed polynomial height since the ring sizes \(p^{h+1}\) and total prime weights are polynomial. The two literal first-level limbs are disjoint modulo \(p\); on either limb where \(p^h\mid I_j\), fix the actual \(x,y\) residues modulo \(p^h\), then the digit after division by \(p^h\) is the same affine high-digit form of §3, with both coefficients nonzero. The completed per-prime angular and mixed bounds therefore remain \(O(\sqrt p)\), not \(p^{h/2}\); a useful normalized bound still needs control of the **actual** \(p^{h+1}\) atom on this same positive stock. No such control is inferred merely from the fixed prime name.
