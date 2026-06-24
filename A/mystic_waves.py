def solve():
    t = int(input())
    for _ in range(t):
        x, n = map(int, input().split())
        print(x * (n % 2))


if __name__ == "__main__":
    solve()
