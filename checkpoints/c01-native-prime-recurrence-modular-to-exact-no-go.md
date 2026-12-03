# C01 checkpoint — native-prime recurrence cannot by itself lift a modular derivative identity to characteristic zero

**Status: PROVED modular-to-exact no-go for the proposed multi-\(q\) recurrence repair. Scalar eighth remains OPEN.**

The current CP90/CP94 derivative identities are genuine congruences at the
native second prime
\[
q.
\]

After clearing denominators one obtains a bounded-degree integer expression
\[
N(\mathbf x)
\]
in the physical roots / exact scores such that
\[
q\mid N(\mathbf x)
\tag{1}
\]
on the selected \(q\)-native configuration.

A tempting repair of the CP99/100 scope gap is:

> if the same physical tuple recurs at many native primes \(q\), multiply the
> moduli until their product exceeds the height of \(N\), forcing
> \(N=0\) over the integers.

This does **not** work in the synchronized exact-\(h\) architecture.

Every admissible native second prime already satisfies
\[
\boxed{q\mid h}
\tag{2}
\]
for the same fixed nonzero literal level \(h\).

Consequently, even if the same congruence (1) held for **every** admissible
native prime dividing \(h\), the strongest automatic conclusion would be
\[
\boxed{
\operatorname{rad}_{\mathcal Q}(h)\mid N(\mathbf x),
}
\tag{3}
\]
where
\[
\operatorname{rad}_{\mathcal Q}(h)
=
\prod_{\substack{q\in\mathcal Q\\q\mid h}}q.
\]

But
\[
\operatorname{rad}_{\mathcal Q}(h)\mid h.
\tag{4}
\]

So the nonzero integer
\[
\boxed{N(\mathbf x)=h}
\tag{5}
\]
is already a formal counterexample to the inference
\[
q\mid N\ \text{for all native }q
\Longrightarrow
N=0.
\]

No amount of recurrence through primes whose only common source is
\(q\mid h\) changes this.

Thus a modular derivative identity can be promoted to characteristic zero
only if one supplies genuinely **independent** arithmetic information:

1. primes not all forced to divide the same exact \(h\);
2. an exact lift quotient whose values agree across primes;
3. a \(q\)-adic multiplicity stronger than the single factor \(q\mid h\);
4. or a direct integer resultant/divisor identity.

The existing first-prime pool does not supply (1) automatically for the
same cleared numerator: the p-side translated-label synchronization
shortcut was separately retracted after the terminal root-private scope
audit.

---

## 1. Native prime product is bounded by the same exact level

Let
\[
\mathcal Q_h
=
\{q:q\asymp n,\ q\mid h\}.
\]

Since the primes are distinct,
\[
\boxed{
\prod_{q\in\mathcal Q_h}q
\le
|h|.
}
\tag{6}
\]

For cubic roots of physical height
\[
|x|\le M,
\]
every exact cubic score difference has
\[
|h|\ll M^3.
\tag{7}
\]

At the critical scale
\[
M=n^{2+o(1)},
\]
this is
\[
|h|\le n^{6+o(1)}.
\]

Hence there are only \(O(1)\) native primes of size \(n^{1+o(1)}\) dividing
one fixed nonzero \(h\), and their whole product never exceeds the quantity
which forced those primes in the first place.

This is categorically different from a Chinese-remainder argument using
independent moduli.

---

## 2. Height comparison cannot rescue the argument uniformly

One might hope that the cleared derivative numerator \(N\) has much smaller
height than \(h\).

No such theorem exists in the current ledger.

The physical voltage already has, before cancellation,
\[
\zeta
=
\frac{
(g-h_{\rm targ})\,r
}{
j-r
},
\]
where
\[
g,h_{\rm targ}=O(M^3),
\qquad
j,r=O(M).
\]

After clearing the one-port denominators and then forming a translated
relative derivative between two center states and two outer records, the
natural numerator has polynomial height
\[
M^{O(1)}
\]
with no proved exponent below \(3\).

The quotient phase introduces additional quadratic \(Q\)-factors and gap
denominators.

Therefore the universal native-prime product bound
\[
\prod q\le M^3
\]
is not known to dominate the relevant numerator heights.

More importantly, (5) shows that no height estimate can turn divisibility by
the prime divisors of \(h\) into zero **without first proving that the
numerator is not allowed to contain the same \(h\)-factor**.

That missing coprimality is itself an arithmetic theorem.

---

## 3. Why the first-prime pool does not provide extra independent moduli

C01 legitimately averages over a large pool of first primes \(p\) before
selecting the hard cell.

But the CP90/CP94 derivative label under discussion is the genuine
\(q\)-native
\[
(\zeta,\nu)
\]
map.

A congruence
\[
q\mid N(\mathbf x)
\]
does not imply
\[
p\mid N(\mathbf x)
\]
for the same physical tuple.

The finite cross-prime synchronization experiment initially suggested such
a phenomenon, but after imposing the real terminal root-private role
conditions every observed collision disappeared.  The corresponding C01
scope-correction checkpoint explicitly retracts that inference.

Therefore one may not multiply the first-prime pool into (6).

---

## 4. Relation to the exact-code cross-prime theorem

C03's exact joint-code budget **does** sum over many primes because it starts
with a literal integer code
\[
L(e)=(\tau,W_\square)
\]
before reducing modulo the prime.

For two different exact codes, a modular collision implies that the prime
divides a fixed nonzero integer difference.  Divisor bounds then apply.

The CP94 derivative situation is the reverse:

- the derivative relation is first created modulo \(q\);
- there is no already-defined exact integer derivative code whose reduction
  is the observed label;
- clearing denominators only gives an integer numerator divisible by \(q\).

So C03's cross-prime mechanism cannot be imported until an exact lift of the
derivative label is constructed.

---

## 5. Precise remaining routes

The modular-to-exact bridge is now typed as follows.

### Valid route A — exact quotient
Construct an integer/rational quantity
\[
\mathcal D_{\mathbf Z}
\]
attached to the physical pair such that
\[
\mathcal D_{\mathbf Z}\bmod q
=
\partial_dF_e
\]
and whose exact value, not merely residue, is retained across the terminal
book.

### Valid route B — independent divisor
Show that the cleared numerator factors as
\[
N=h^mR
\]
with an explicitly controlled \(R\), and that the derivative congruence
forces a native prime to divide \(R\) rather than the already-known
\(h\)-factor.  Then divisor sparsity may act on \(R\).

### Valid route C — direct finite-field expansion
Avoid lifting altogether and prove the needed translated-overlap /
low-doubling expansion directly over \(\mathbf F_q\), using the synchronized
physical sample.

### Invalid route
\[
\text{“repeat the same modular derivative equality for many }q\mid h
\text{ and multiply the primes.”}
\]

No global STATUS.md / HANDOFF.md edit is made.
