# Deep-square five-root supplier: two true prime-square matchings force the ordinary defect to zero

**Branch:** `research/five-root-multiprime-raw-supplier`  
**Status:** unconditional terminal/interface theorem.  The current deep-cell inverse already has the right modulus depth and prefix-safe fixed prime pair; the missing step is same-target scalar coverage.

This gives a stronger critical-height supplier interface than accumulating
many depth-one native primes.

## 1. Literal five-root statement

Work in integral depressed coordinates
[
                 P(X)=X^3+kappa X,
qquad |X|le H=O_P(M).
]
Fix a complete source quartet, hence its exact nonzero scalar (t), and
expose one positive root (a) of a target quartet
[
                 (a,d;b,c),
qquad P(a)+P(d)-P(b)-P(c)=t.                              	ag{1}
]
Write its ordinary raw defect
[
                 h=a+d-b-c.                               	ag{2}
]

Let (m_1,m_2) be coprime positive moduli fixed before the remaining target
roots are read.  At each modulus suppose the two positive target roots can
be perfectly matched to the two negative target roots:
[
 {a,d}equiv{b,c}pmod {m_i},
 qquad i=1,2,                                             	ag{3}
]
where the matching permutation may be different at the two moduli.

Then (3) implies
[
                 hequiv0pmod{m_1m_2}.                   	ag{4}
]

### Proposition 1 — deep product forces the exact ordinary defect

If
[
                 m_1m_2>4H,                               	ag{5}
]
then (h=0) exactly.  For the fixed five-root prefix, the target quartet
then has only (M^{o(1)}) actual completions.

### Proof

The first assertion follows from (4) and (|h|le4H).

With (h=0),
[
                 d=b+c-a.                                 	ag{6}
]
The linear term of the depressed cubic cancels from (1), and the exact
cubic identity is
[
egin{aligned}
t
 &=a^3+(b+c-a)^3-b^3-c^3\
 &=3(b+c)(a-b)(a-c).                                      	ag{7}
end{aligned}
]
Because (t
e0), all three factors in (7) are nonzero.  Every ordered
triple
[
        B=b+c,qquad X=a-b,qquad Y=a-c
]
satisfies
[
                 3BXY=t.                                  	ag{8}
]
The polynomial-height nonzero integer (t) has (M^{o(1)}) ordered
factor triples.  Each triple determines (b=a-X), (c=a-Y), and then
(d) by (6).  The extra linear compatibility
(B=2a-X-Y) only deletes candidates.  This proves the subpower completion
bound.

After the fixed integral depression/scaling for a general cubic, the same
argument has only fixed coefficient factors and the same subpower divisor
cost.

Thus two true prime-square matchings supply the **actual ordinary raw
coordinate**, not merely an unordered negative-root list.  They may be fed
to the full-product ordinary-coordinate part of the existing five-root CRT
terminal; once (5) holds, the direct characteristic-zero argument above is
even shorter.

## 2. Critical-height parameter match

Now take
[
                       Masymp n^2.
]
The existing deep-prime-square intersection theorem works with
[
      qasymp n^{1/2+eta},qquad
      sasymp n^{1/2+eta},
qquad eta>0,
]
on an appropriate common-depth-two branch.  Therefore
[
                       q^2s^2
          asymp n^{2+4eta}
          =M,n^{4eta}.                                  	ag{9}
]
For large (n), (9) has fixed-power margin over the height in (5).

Consequently:

> **Two-square supplier criterion.**  If a power-dense part of the
> critical scalar residual can be placed, with one fixed true pair of
> primes (q,s) from the deep-cell inverse, into target quartets having a
> positive-to-negative perfect matching modulo (q^2) and another such
> matching modulo (s^2), then that part is immediately a
> (M^{o(1)}n^5) five-root corpus.

This criterion needs no raw quadratic prediction and no extra native
prime dividing the scalar.

## 3. Why this avoids prime-selection entropy

The deep-cell theorem first extracts two **fixed genuine primes**
(q,s) from the same original input by intersecting their rich
prime-square root sets.  The pair is selected before an individual target
quartet is completed.

Therefore the desired tests are prefix-safe once that branch has been
selected: there is no answer-dependent bank of primes to enumerate.
At a fixed (q,s), the congruence in (3) is simply a physical matching
property of the target roots.

This differs essentially from

* a prime chosen because it divides an unread target score jump;
* a prime chosen from the factorization of an unread raw gap; or
* the field-flag examples where every completed target comes with its own
  decoding prime.

The only remaining question is **coverage**, not modulus provenance.

## 4. Relation to the existing deep-cell inverse

`notes/deep-prime-square-intersection-carry-free-grids.md` already proves
that on the common-depth-two branch there are two true nearby primes
(q,s) with a power-dense intersection of their rich (q^2)- and
(s^2)-cells.  The corresponding bipartite root graph is simple because
(q^2s^2>M), and after a small edge deletion it has exact integer
potentials
[
             x_{ij}=	au+s^2u_i+q^2v_j.                     	ag{10}
]
Its fundamental cycles have exact ordinary alternating sum zero.

The same note explicitly identifies the current gap: the weighted
deep-cell incidence does **not** force the roots of an original scalar
tuple to carry the second prime-square matching.

Proposition 1 above shows that this gap is now exactly the supplier gap.
No further five-root decoding is required after it is crossed.

For a four-root target, even the permutations at (q^2) and (s^2) may
differ: the ordinary defect is the sum of positive roots minus the sum of
negative roots, so every perfect matching implies its divisibility by the
whole modulus.

## 5. Comparison with the anchored depth-one CRT square

The anchored depth-one raw supplier has
[
                     pqmid h,D,ell
]
with completely legal known-scalar provenance, but its proved positive
extraction has (pq<n^{1/2}) under the available excess budget.  It has
coverage but not depth.

The deep-square interface instead has
[
                     q^2s^2>M
]
with fixed-prime provenance.  It has the needed depth already.  Its missing
piece is to transfer the **same original scalar target** into both square
matchings.

This makes the deep-square route a cleaner P0 than trying to multiply many
new depth-one primes.

## 6. The exact positive theorem needed next

It is enough to prove one of the following, with original positive weights
or multiplicities retained.

### A. Same-target double-square matching

On a power-dense portion of the deep common-depth-two scalar branch, every
selected target quartet has a positive/negative matching modulo (q^2)
and one modulo (s^2), for the already fixed pair (q,s).

### B. Five-root frequent double-square coverage

For enough five-root prefixes in the excessive mass, a positive fraction
of their target weight lies in the fixed (q^2/s^2) intersection with
both matching roles.  Proposition 1 then pays each such prefix.

### C. An equivalent exact ordinary-cycle transfer

It is also enough to prove directly that the target quartet's ordinary
defect is divisible by (q^2s^2).  The two explicit matchings are only one
physical way to certify this.

What is **not** enough is that the four target roots all lie somewhere in
the (q^2/s^2) potential grid.  Grid membership without the actual signed
positive-to-negative roles does not imply (4), exactly as the deep-cell
note warns.

## 7. P0 update

For the multi-prime/raw-moment supplier program, the highest-value positive
successor is now:

> **Transfer original scalar weight into a fixed double-prime-square
> positive/negative matching at the deep-cell intersection.**

It has all three properties that the depth-one attempts struggled to
combine:

1. genuine original primes;
2. prefix-safe fixed labels;
3. critical raw modulus depth (q^2s^2>M).

Only same-target coverage remains.
