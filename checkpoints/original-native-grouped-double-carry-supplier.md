# A true double-carry, one-colour supply from the original scalar octets

**Proved supplier in the stated range, not a fifth-scale bound.** Let \(f\) be a fixed integral cubic and \(X\subset[1,M]\), \(|X|=n\), be the original (unweighted) roots. Write
\[
T=\int_0^1 |F(\theta)|^8\,d\theta,\qquad F(\theta)=\sum_{x\in X} e(\theta f(x)).
\]
For every prime \(p\), among the **same original eight-tuples** there are at least \(T/p^4\) ordered records with a guarded choice of four slots, two positive and two negative, with the following properties:
1. Those four physical roots \(x_1,x_2,x_3,x_4\) are in one raw residue class modulo \(p\).
2. Their true raw and score defects satisfy
\[
       D=x_1+x_2-x_3-x_4\equiv0\pmod {p^2},\qquad
       d=f(x_1)+f(x_2)-f(x_3)-f(x_4)\equiv0\pmod {p^2}.                  \tag{1}
\]
The remaining four physical roots exactly compensate the score defect \(d\). In the critical low-fold case \(M=n^{2+o(1)}\), \(T=n^{6-o(1)}\), for typical \(p\asymp n^\beta\) at each fixed \(0<\beta<1/2\) essentially this entire lower bound can be made **proper**, with \(D,d\ne0\), and with true bounded-inventory reads
\[
             |D/p^2|\le O(M/p^2),\qquad
             d/p^2\in K_{2,p},\quad |K_{2,p}|\le (n/p)^2n^{o(1)}.         \tag{2}
\]
The \(K_{2,p}\) premise is the supplied actual small folded score kernel of that model, not an assertion of small score growth for arbitrary input.

## 1. Positive grouped contraction on the physical roots

Let \(X_r=X\cap(r+p\mathbb Z)\), with sum \(F_r\); if \(R\) classes are occupied then \(|F|^4\le R^3\sum_r |F_r|^4\). Split the **real directed** chords of each class into the \(p\) possible labels \(\nu=(x-y)/p\bmod p\). Put
\[
 H_{r,\nu}(\theta)=
    \sum_{\substack{x,y\in X_r\\(x-y)/p\equiv\nu\ (p)}}
                   e(\theta(f(x)-f(y))).
\]
Since \(|F_r|^2=\sum_\nu H_{r,\nu}\), another Cauchy inequality gives
\[
       T\le R^3 p\sum_{r,\nu}\int |H_{r,\nu}|^2|F|^4 .                   \tag{3}
\]
Expand the integral in the actual frequencies. A pair of directed chords contributes \(d\) with the **difference** of its two raw differences divisible by \(p^2\). Writing each root as \(r+pt\) and applying the integer Taylor identity \(f(r+pt)\equiv f(r)+p f'(r)t\bmod p^2\) proves the score congruence. Therefore the integral counts precisely the indicated original octets. Neither an approximate score count nor an artificial match after block replacement is used. The lower bound is \(T/(R^3p)\ge T/p^4\).

## 2. Pay accidental repeats and the two exact zero lines

Remove \(O_f(1)\) roots at the bottom if needed so \(f\) is injective and the reflected exceptional binary sum is absent on the remaining positive tail. The usual binary divisor count is then \(O(L)\) for every fixed actual binary score sum, and for every nonzero fixed difference, where \(L=M^\epsilon\) with arbitrarily small \(\epsilon>0\). Treat difference zero separately by injectivity. In particular every translated scalar triple with any \(\pm\) signs has \(O(Ln)\) representations, and every four-slot score defect has \(C_4(d)\le T_4\ll Ln^2\).

Suppose the occupied raw class cap is \(B\), and let \(K_{2,p}\) contain the normalized actual four-slot score defects divisible by \(p^2\). Denote by \(Q_p(d)\) the physical guarded four-root count at \(d\). On the original marked ledger:
* **Zero score:** \(\sum_{r,\nu}[e(0\theta)]|H_{r,\nu}|^2\le \sum_r\int |F_r|^4\ll LnB\). Testing against the genuine zero coefficient of \(|F|^4\) costs \(O(L n^3B)\).
* **Zero raw defect at nonzero score:** for \(x_1+x_2=x_3+x_4=s\), the score defect factors as \(-(3as+2b)(x_1-x_3)(x_2-x_3)\) if \(f(t)=at^3+bt^2+\cdots\). For each fixed nonzero \(d\), three signed divisors determine the literal quartet, up to fixed ambiguity. Thus the total cost is \(O(L n^2 |K_{2,p}|)\).
* **Internal guarded repeat:** at fixed nonzero \(d\), an opposite-sign cancellation leaves one fixed nonzero binary difference and at most \(B\) choices for the repeated root. If a same-sign pair repeats, choose that root (at most \(n\)) and solve the one fixed binary sum on the other shore. Total \(O(L n^3 |K_{2,p}|)\).
* **Internal free repeat:** at fixed nonzero \(d\), there are \(O(Ln)\) free quartets with a repeat by the same binary argument. There are at most \(nB^3\) guarded quartets in all, so this costs \(O(L n^2 B^3)\).
* **A guarded/free common root:** fix that root and the other three guarded roots in its raw class, at most \(nB^3\) choices. For a cancellation the remaining three free roots realize a fixed signed sum. For equal signs of the common root they realize a different but still fixed signed sum. Both cost \(O(Ln)\), hence \(O(L n^2 B^3)\). There are only a fixed number of named repeated-slot choices.

These bounds do not need a cap on fibers modulo \(p^2\).

For the typical raw cap, for \(p\asymp P\) each nonzero actual raw difference has only \(O(\log M/\log P)\) prime divisors in the dyad, so \(\sum_p\sum_r |X_r|^2\ll nP+Ln^2\). For almost all these primes, remove a power-small raw fraction from classes exceeding \(B=n^\eta n/P\), with an arbitrarily small fixed \(\eta>0\). Hölder and the general \(T_8(Y)\ll L|Y|^6\) bound show that this deletes a power-small fraction of the original near-sixth stock, before reapplying (3) to the surviving true vertices. The \(K_{2,p}\) bound survives deletion unchanged. Explicitly the four error scales for \(T=n^{6-o(1)}\) are, up to \(n^{O(\eta)}\) loss,
\[
          {n^4\over P},\quad {n^4\over P^2},\quad
          {n^5\over P^2},\quad {n^5\over P^3}.
\]
They are each power-small against \(T/P^4\) for every fixed \(\beta<1/2\), choosing \(\eta\) below the strict margins.

Each surviving true record has \(D\ne0\) and can only be counted by divisor-many such primes. Summing gives a real bank of size \(\gg T/P^3\) up to height losses, not \(T\). Equivalently at each such prime there are at least
\[
              \frac{T}{L n^2p^4}=(n/p)^4 n^{-o(1)}
\]
different fully ordered proper guarded four-root records with some true complement, after deleting the bad cases. This follows by the \(Ln^2\) bound on each free exact score level, not by predicting a target menu.

## 3. The precise payment still missing

For fixed \(D,d\ne0\) the true guarded equation is the cubic surface of [the Markoff coordinates](https://github.com/Su-long-ai/math/blob/6860359a645e47844b234c25276f0ad771b38d3e/checkpoints/original-rigid-prune-three-point-progressions.md#3-what-is-paid-for-a-genuine-four-place-sum-equality). A uniform power below \((n/p)^2\) for \(Q_p(d)\) on the \(K_{2,p}\) kernel would contradict the supplied near-six lower bound; it does not follow from a binary divisor estimate after fixing additional coordinates. The exact \(D=0\) lines were paid above. For comparison, simply choosing three raw roots and using a hypothetical generic raw \(p^2\) cap \(n/p^2\) for the last one would give the critical \((n/p)^4\) total, not a strict improvement. Neither such a cap nor a conjectural Markoff improvement is used in the supplier. No unrestricted power-saving conclusion is obtained here.

The regression enumerates the original quartets and tests the grouped Fourier ledger against the same true eighth counts, including a proper nonzero witness obtained from two disjoint scaled \(1729\) representations.
