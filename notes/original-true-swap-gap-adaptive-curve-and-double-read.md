# True swap-gap row decoder, exact adaptive curves, and one-prime double reads

**Status.** Exact fourth-scale receiver, plus a centered positive supply of two real pairings modulo the **same** prime on a factorized true ledger. This is not the eighth-moment bound. A short menu of actual common paired labels, or of their integer lifts on the unrestricted original stock, is still missing.

Let \(f(t)=a t^3+b t^2+c t+e\), \(a\ne0\), and \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\). Write a real four-root row
\[
 X=(P_1,P_2;Q_1,Q_2),\quad
 v(X)=f(P_1)+f(P_2)-f(Q_1)-f(Q_2),\quad
 \ell=P_1-P_2,\quad m=Q_1-Q_2,\quad u=P_1+P_2-Q_1-Q_2 .
\]
Let \(r_v\) be the number of all such ordered rows at integer \(v\); \(T=\sum_v r_v^2\) is the original moment. Write \(L=M^{o(1)}\) for fixed degrees and fixed \(f\). A row with \(\ell m\ne0\) will be called internally distinct. The matching equation for two rows, \(v(X)=v(Y)\), is the original four-plus/four-minus equality, by reversing the signs of the second row.

## 1. Two actual pairings and their exact row fibre

Use the sums of raw cubes of actual paired differences:
\[
 h_-(X)=(P_1-Q_1)^3+(P_2-Q_2)^3,\quad
 h_+(X)=(P_1-Q_2)^3+(P_2-Q_1)^3 .
\]
These read the same actual row with two pairings; no changed root is introduced. Put
\[
 r=h_+-h_-=3\ell m u,\qquad
 h_\pm={u^3+3u(\ell\pm m)^2\over4}.                          \tag{1}
\]
At a specified nonzero integer \(r\), enumerate \((\ell,m,u)\) by the three signed nonzero divisors of \(r/3\). The four roots then have all their relative differences fixed and differ only by a common integer translation. On such a translation \(t\), the score difference is a polynomial of degree two with coefficient \(3a u\ne0\). Thus at every fixed \((v,r)\) with \(r\ne0\), there are \(L\) actual rows.

If \(r=0\) in an internally distinct row, \(u=0\). Both pairs have the same raw sum \(s\) and
\[
 4v=(3as+2b)(\ell^2-m^2).                                   \tag{2}
\]
When \(v\ne0\) the first factor divides \(4v\), so there are \(L\) choices of \(s\). Factor the nonzero difference of squares to recover \(\ell,m\), hence the row, in \(L\) choices. If \(v=0\), the crude \(r_0\le Ln^2\) suffices: each nonzero score difference has only \(L\) literal chord representations (its raw shift divides it), and the zero score difference has at most \(3n\). This is the only exceptional \((v,r)\) cell among internally distinct rows.

For comparison, the [public peer's fixed \(D,K\) fibre](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md) already uses divisor enumeration and the nonzero raw-sum difference as the quadratic translation coefficient. Its label is the product of the **four cross-shore** gaps; (1) instead is a homogeneous cubic difference of two actual pairings, with the raw-sum condition built into every nonzero label. Equation (2) additionally handles the zero label at nonzero score.

## 2. A fourth-scale adaptive curve receiver

For each true score \(v\), let \(F_v(R,S)\) be any prescribed nonzero polynomial of total degree at most a fixed \(D\), over \(\mathbb R\) if desired. There is no coefficient-height assumption. The number of pairs of internally distinct rows with
\[
 v(X)=v(Y)=v,\qquad F_v(r(X),r(Y))=0,\qquad v\text{ unrestricted} \tag{3}
\]
is \(O_D(Ln^4)\), including \(v=0\). Indeed, the whole \(v=0\) population is at most \(r_0^2\le Ln^4\). For \(v\ne0\), there are at most \(D\) values of \(R\) making \(F_v(R,S)\) identically zero as a polynomial in \(S\). For each remaining actual \(X\), at most \(D\) values of \(r(Y)\) are possible, each with \(L\) rows. For exceptional \(R\), fix \(Y\) instead and use \(L\) actual \(X\)'s for each of those \(R\). Sum against the \(n^4\) possible true rows. In particular one may prescribe an entirely arbitrary menu of \(J\) integer opponent gaps after the **complete mixed row** \(X\) has been seen, for a price \(LJ n^4\). This is not an instruction to regard four roots of a solely positive or negative shore as that mixed row.

Separately, if only the first row has a pre-fixed nonzero \(r(X)\) and the second is unrestricted, there are \(Ln^3\) matching pairs: divisor enumeration of \((\ell,m,u)\) leaves a common translation with at most \(n\) choices for the first row, and \(r_v\le r_0\le Ln^2\) for the other row. Defining the same single transposition directly on a four-plus/four-minus octet gives this identical bound for its nonzero integer global change. Internally repeated rows, if not already deleted, can be paid at \(Ln^5\) per type in the original eighth moment: fixing five of their seven independent root positions leaves one opposite-sign score difference. A nonzero difference has \(L\) representations. In the zero case, one of the five initially fixed positions is determined up to \(O(1)\) choices by the other four and the genuine score equation, after deleting the cancelling pair. Multiply by the at most \(3n\) zero-difference pairs.

## 3. One-prime double read with a valid nonzero modular guard

Assume throughout this section \(M\le n^B\) for fixed \(B\). Let a nonnegative, **\(p\)-independent** weight \(w(X)\le n^{o(1)}\) on actual rows be supported on internally distinct rows, for example a guarded auxiliary CRT bank already fixed before choosing this prime. Put \(c_v=\sum_{v(X)=v}w(X)\). Suppose one has a genuine crossed signed signal at a fixed real angle \(d\):
\[
  S(d)=\sum_v e(vd)\,r_v c_v,\qquad |S(d)|\ge T/n^{o(1)}.   \tag{4}
\]
If repeated rows are present in the initial weight, the \(Ln^5\) bound just proved makes their removal harmless whenever \(T\ge n^{5+\delta}\) with fixed \(\delta>0\).

Take a dyadic ordinary prime bank \(p\asymp P\), where \(P\) is a fixed positive power of \(n\); ignore \(p=2,3\). Remove from the row weight the event \(r(X)=0\bmod p\) **before matching**. The integer \(r=0\) part has mixed mass \(\sum_v r_v c_{v,r=0}\le Ln^4\) by (2) and the full zero-score cell. Each actual remaining \(r\ne0\) is divisible by at most \(L\) primes in the bank, so summing its lost mixed mass over the bank gives at most \(LT\). For example, by Markov the loss in (4) is at most \(L(n^\eta T/P+n^4)\) at all but an \(O(n^{-\eta})\) proportion of the bank, for any fixed small \(\eta>0\). This uses the **unmatched** \(r_v c_v\) mass, not a claim about a tiny exceptional proportion after a \(p^2\) selection. If the initial input has \(T\ge n^{5+\delta}\) and \(\eta<\log_n P\), these errors and the repeat error are power-small relative to (4). The argument does not establish this guard for an arbitrary frozen prime on which the starting weight already depends.

On the retained weight use the single label vector \(\tau=(h_-,h_+)\bmod p\), and denote the labelled row mass by \(c_{v,\tau}\). Draw the two genuine rows from this **same** retained bank. The capped nonnegative pair normalization
\[
 \gamma_{v,\tau}=\min\{K,\ r_v/(p^2 c_{v,\tau})\},\qquad
 J(d)=\sum_{v,\tau:c_{v,\tau}>0}e(vd)\gamma_{v,\tau}c_{v,\tau}^2
\]
gives \(J(d)=p^{-2}S_{\rm retained}(d)+O(T/(p^2 K))\). In fact the uncapped identity is exact. A capped cell necessarily has \(c_{v,\tau}<r_v/(p^2K)\), and there are at most \(p^2\) cells at each \(v\); charge the error by \(r_v^2/(p^2K)\). Taking \(K\) sufficiently subpower above the stipulated loss retains a nonzero copy of the original signed signal. This is the same clipping mechanism as the [one-native-label supplier](https://github.com/Su-long-ai/math/blob/d482d502/notes/support-astra63-full-scale-crt-unique-feature-receiver.md), here applied to an actual pair of row labels after a justified nonzero guard. At \(d=0\), ordinary Cauchy also gives the unweighted label-match lower bound with price \(p^2\).

## 4. Four modular target pairs per row, conditional on the read values

Suppose the two roots on one shore of \(X\) have been fixed. If this is the \(Q\) shore, interchange the shore names, which negates each relevant reading. For the \(P\) shore, \(\ell\) and its sum are known. For each supplied pair \((h_-,h_+)\in\mathbb F_p^2\) with \(r\ne0\), put
\[
 B_*=2(h_++h_-),\qquad C_*={r\over3\ell}.
\]
Now (1) gives
\[
 u^4+3\ell^2u^2-B_*u+3C_*^2=0,\qquad m=C_*/u.              \tag{5}
\]
All the ways used to divide are allowed by the guard. The quartic has leading coefficient one, so there are at most four \((u,m)\) pairs. Each recovers the target pair from its raw sum and difference. Thus the two matched genuine rows have at most \(16\) ordered four-target **residue** completions per given common read pair and the two fixed shores, even without using the true score equality again. If the actual retained root lifts are unique, this is an integer bound too; without that condition one must pay actual residue multiplicities or use additional legitimate CRT data. The procedure does not itself make the common read pair a subpower menu, lift any nonzero residue, or put the final conditional bound on the unconditional stock.
