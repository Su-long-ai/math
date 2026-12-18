# Gaussian-weighted first moment at true high-prime products

18 December 2026 UTC. **An unconditional one-root estimate. It
does not control the matched two-root count at one actual sum.**

Let \(y\asymp(\log T)^{3/2}\), fix an integer \(r\ge1\), and
write
\[
 \delta=\frac1{20r},\qquad
 \lambda=1-\delta,\qquad \sigma=\frac13-\frac1{50r},
 \qquad W(x)=\exp(-(\log x)^2)\quad(x>0).
\]
There is a deterministic bank \(\mathcal B\) of at most
\(y^{\,7/10+\delta+o(1)}\le y^{3/4+o(1)}\) exceptional
primes. Its primes are selected from
\((\log T)^{13/10}<p\le y\). Write \(\mathcal G\) for the
remaining primes in that high interval. For every product
\(q\) of at most \(r\) distinct primes of \(\mathcal G\),
each nonprincipal character \(\chi\bmod q\), and every
nonzero integer \(M\) of fixed polynomial height in \(T\),
\[
 \sum_{\substack{n\ge1,\ P^+(n)\le y\\(n,M)=1}}
                  W(n/H)\chi(n)\ll H^\sigma T^{o(1)} .         \tag{1}
\]
The same holds with the squarefree condition added. Here \(H\)
may vary on any fixed polynomial-scale window in \(T\); the
cutoff \(y\) is frozen. In particular at \(H\asymp T\) this is a
fixed-power bound on the true Gaussian-weighted character sum.
The exponent \(1/(50r)\) depends on fixed \(r\); the theorem cannot
be iterated on successive blocks to produce a polynomial-sized
modulus.

## 1. Recover the exceptional bank before looking at the roots

Partition the prime interval above \(y^\lambda\) into \(O(\log y)\)
dyadic blocks \(I\) at height \(P\gg y^\lambda\), allowing boundary
blocks. In each block use
\[
 S_I(\chi,t)=\sum_{\ell\in I,\ \ell\ {\rm prime}}
                        \chi(\ell)(\ell/P)^{-\sigma-it}.
\]
The ratios \(\ell/P\) in the block are bounded above and below.
Take all primitive characters of conductor at most \(Q=y^r\).
Raising \(S_I\) to power \(2r\) gives a Dirichlet polynomial
of length \(O_r(P^{2r})\) whose squared coefficient norm is
\(O_r(P^{2r})\): a fixed product of \(2r\) primes comes from at
most \((2r)!\) ordered lists, and each summand has bounded weight.
The [primitive-character large sieve](https://arxiv.org/html/2611.01522v2)
then bounds the \(4r\)-th moment at fixed \(t\) by
\[
                         \ll_r (Q^2+P^{2r})P^{2r}.
\]
Thus the number of primitive characters with
\(|S_I(\chi,t)|>P y^{-\delta}\) is at most
\(O_r(y^{2r(1-\lambda)+4r\delta})\). Constants and losses in
this exceptional count are measured on the **\(y\) scale**.

Use a net of mesh \(y^{-\delta}\) on \(|t|\le y^{2/5}\);
the derivative in \(t\) is \(O_r(P)\) because the factor
\(\ell/P\) has bounded logarithm. A character which is not
exceptional on the net therefore has
\(|S_I(\chi,t)|\ll_r P y^{-\delta}\) throughout that interval.
The union over times and blocks has size
\[
 y^{\,2r(1-\lambda)+4r\delta+2/5+\delta+o(1)}
                   =y^{\,7/10+\delta+o(1)} .
\]
From a bad conductor remove its prime endpoints **only if
the conductor itself is a product of at most \(r\) distinct
primes in the stated high interval**. Each such conductor
contributes at most \(r\) endpoints. Thus no primitive
nonprincipal character of a product of these surviving primes
is exceptional. An imprimitive nonprincipal character of a
surviving product has a nontrivial primitive conductor made
out of a subset of the same primes. For its Euler product
one deletes the missing local factors, rather than estimating
multiples of bad conductors as if they too were primitive.

## 2. The real height weight

On \(\Re z=\sigma,\ |\Im z|\le y^{2/5}\), the logarithm of the
absolute value of the smooth character Euler product is bounded
above by the first prime-power terms plus a term
\(O_r(\sum_{\ell\le y}\ell^{-2\sigma})\). The good prime blocks
give \(O_r(y^{1-\sigma-\delta}\log y)\); the low primes not in
those blocks give \(O_r(y^{\lambda(1-\sigma)})\). All these
are \(o(\log T)\), since
\[
       1-\sigma-\delta<2/3,\qquad
       \lambda(1-\sigma)<2/3,\qquad 1-2\sigma<2/3 .
\]
The sign of the first prime-power term is irrelevant to this
upper bound. The squarefree Euler product \(\prod(1+\chi(\ell)
\ell^{-z})\) has the same first term and the same absolute higher
term bound. Deleting all prime factors of \(M\), as well as the
extra Euler factors of an imprimitive character, multiplies the
absolute bounds by \(T^{o(1)}\), uniformly: there are
\(O(\log T)\) distinct primes dividing a polynomial-height integer,
and the reciprocal \(\sigma\)-power sum over that many smallest
possible primes is \(O((\log T)^{1-\sigma})=o(\log T)\).

The Mellin transform of \(W\) is \(\sqrt\pi\exp(z^2/4)\).
Use the line \(\Re z=\sigma>0\) with the appropriate finite
Euler product; its underlying smooth Dirichlet series is
absolutely convergent on this line. On the retained net
interval the Euler factor bound is \(T^{o(1)}\), and the
Gaussian Mellin kernel is integrable. On the complementary
tail the bound \(\exp(O_r(y^{1-\sigma}))\) for the Euler product
is more than absorbed by the Gaussian
\(\exp(-|\Im z|^2/4)\), since \(4/5>1-\sigma\).
This proves (1), including the height and deletion uniformity.
For \(a\) a unit modulo \(q\), ordinary character orthogonality
now gives the Gaussian-weighted count in \(a\bmod q\) equal to
the weighted unit-stock count divided by \(\varphi(q)\), with
error \(O(H^\sigma T^{o(1)})\).

## 3. Use and limits of the deleted endpoints

The bank is independent of the actual smooth words. With
\(L=\log T\) it has size at most \(L^{9/8+o(1)}\), and each of
its primes is \(>L^{13/10}\). Its reciprocal \(1/8\)-power sum
is \(O(L^{77/80+o(1)})=o(L)\). Thus it satisfies the
[Euler condition for relative disposal of a large bank part](polylog-friable-energy-low-prime-bank-exclusion.md)
on a true extremal energy stock. The initial bank
\(p\le L^{13/10}\) is also disposable at every fixed polynomial
part threshold when \(\beta\) is near \(3/4\).
Consequently, after the usual relative low-height and shared
support trims, real marks can be extracted from the surviving
high primes of the actual roots; one need not delete every
word containing a single exceptional prime. The modulus count
\(r\) in (1) is fixed. This does not assert the same estimate
after conditioning on an arbitrary number of other residues.

A positive Gaussian weight can majorize an actual dyadic stock
up to an absolute factor. That is not a deduction of a power
error for the **sharp-cutoff character sum**: subtracting and
restoring its boundary regions would need a separate estimate.
Likewise, (1) counts one genuinely smooth root, not two roots
whose actual sum is fixed. No \(T^{3/4-\epsilon}\) bound for
the original energy is inferred.
