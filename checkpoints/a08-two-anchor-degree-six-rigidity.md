# A08 checkpoint: degree six is optimal in the two-anchor monomial template

**Status: PROVED template-level rigidity.**

For the general ansatz
[
X_1=A-r^a m,quad X_2=B+r^a m,quad
X_3=m+Cr^b,quad X_4=-Cr^b,
]
with
[
S=A+B
e0,qquad D=A^2-B^2
e0,
]
the fixed-level condition factors as
[
mleft[
m^2+3(Sr^{2a}+Cr^b)m+3(-Dr^a+C^2r^{2b})
ight]=0.
]

A nonconstant polynomial (m(r)) is exactly what is needed for varying
ordinary defect.

- (a=1) is impossible: the quadratic discriminant has a simple zero at
  (r=0) for (bge1), while for (b=0) its constant term is
  (-3C^2).
- Assuming all root polynomials have degree at most (5), the degree ledger
  leaves only ((a,b,deg m)=(2,3,2)) or ((3,4,2)).
- Direct coefficient comparison kills both candidates.

Hence every nonconstant polynomial branch in this whole template satisfies
[
oxed{max_ideg X_ige6.}
]

The broad-defect A08.13 family attains degree (6) at
[
a=2, b=1, C^2=D.
]

So its high degree cannot be repaired by simply changing the monomial powers
inside the same Choudhry architecture.

Proof:
[notes/a08-two-anchor-degree-six-rigidity.md](../notes/a08-two-anchor-degree-six-rigidity.md)

Regression:
[experiments/a08_two_anchor_degree_barrier.py](../experiments/a08_two_anchor_degree_barrier.py)

**NEXT:** search genuinely different degree (3)--(5) fixed-level
four-cube identities, or enlarge the rigidity theorem beyond the monomial
two-anchor template.
